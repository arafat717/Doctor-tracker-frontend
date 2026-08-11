/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Trash2, Phone, MapPin, Users } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IPatient } from "@/src/types/Doctor.types";
import { useDeletePatientMutation, useGetDoctorsPatientsQuery } from "@/redux/api/doctorApi";
import AddPatientForm from "../Doctor/Addpatientform";
import ConfirmDialog from "../Doctor/Confirmdialog";



interface DoctorPatientsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doctorId: string | null;
  doctorName?: string;
}

function PatientRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 animate-pulse">
      <div className="h-9 w-9 rounded-full bg-[#E5E7EB] shrink-0" />
      <div className="space-y-2 flex-1">
        <div className="h-3.5 w-32 rounded bg-[#E5E7EB]" />
        <div className="h-3 w-44 rounded bg-[#E5E7EB]" />
      </div>
    </div>
  );
}

export default function DoctorPatientsDialog({
  open,
  onOpenChange,
  doctorId,
  doctorName,
}: DoctorPatientsDialogProps) {
  const [patientToDelete, setPatientToDelete] = useState<IPatient | null>(null);

  const { data, isLoading, isFetching } = useGetDoctorsPatientsQuery(doctorId, {
    skip: !doctorId || !open,
  }) as any;
  const [deletePatient, { isLoading: isDeleting }] = useDeletePatientMutation();

  const patients: IPatient[] = data?.data?.patients ?? [];

  const handleDelete = async () => {
    if (!patientToDelete) return;
    const toastId = toast.loading("Removing patient...");
    try {
      await deletePatient(patientToDelete.id).unwrap();
      toast.success("Patient removed", { id: toastId });
      setPatientToDelete(null);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not remove patient", {
        id: toastId,
      });
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{doctorName ?? "Doctor"}'s patients</DialogTitle>
            <DialogDescription>
              View, add, or remove patients assigned to this doctor.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {doctorId && <AddPatientForm doctorId={doctorId} />}

            <div className="space-y-1">
              {isLoading || isFetching ? (
                <div className="divide-y divide-[#F1F5F9]">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <PatientRowSkeleton key={i} />
                  ))}
                </div>
              ) : patients.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-7 h-7 text-[#CBD5E1] mx-auto mb-2" />
                  <p className="text-sm font-medium text-[#111827]">
                    No patients yet
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Patients added under this doctor will show up here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#F1F5F9]">
                  {patients.map((patient) => (
                    <div
                      key={patient.id}
                      className="flex items-start justify-between gap-3 p-3 hover:bg-[#F8FAFC] rounded-lg transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#111827] truncate">
                          {patient.name}
                        </p>
                        {patient.condition && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#128C84]/10 text-[#128C84]">
                            {patient.condition}
                          </span>
                        )}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-[#6B7280]">
                          {patient.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" /> {patient.phone}
                            </span>
                          )}
                          {patient.address && (
                            <span className="flex items-center gap-1 truncate">
                              <MapPin className="w-3 h-3 shrink-0" />{" "}
                              {patient.address}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPatientToDelete(patient)}
                        className="shrink-0 p-1.5 rounded-lg text-[#6B7280] hover:text-red-600 hover:bg-red-50 transition-colors"
                        aria-label={`Remove ${patient.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(patientToDelete)}
        onOpenChange={(open) => !open && setPatientToDelete(null)}
        title="Remove this patient?"
        description={`This will remove ${patientToDelete?.name ?? "this patient"} from the doctor's patient list. This can't be undone.`}
        confirmLabel="Remove"
        isLoading={isDeleting}
        onConfirm={handleDelete}
      />
    </>
  );
}
