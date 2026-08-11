/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IPatient } from "@/src/types/Patient.types";
import { useUpdatePatientMutation } from "@/redux/api/patientApi";



const patientSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  condition: z.string().trim().optional(),
  address: z.string().trim().optional(),
  phone: z.string().trim().optional(),
});

type PatientFormValues = z.infer<typeof patientSchema>;

const emptyValues: PatientFormValues = {
  name: "",
  condition: "",
  address: "",
  phone: "",
};

interface PatientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient: IPatient | null;
}

export default function PatientFormDialog({
  open,
  onOpenChange,
  patient,
}: PatientFormDialogProps) {
  const [updatePatient, { isLoading }] = useUpdatePatientMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (open) {
      reset(
        patient
          ? {
              name: patient.name,
              condition: patient.condition ?? "",
              address: patient.address ?? "",
              phone: patient.phone ?? "",
            }
          : emptyValues,
      );
    }
  }, [open, patient, reset]);

  const onSubmit = async (values: PatientFormValues) => {
    if (!patient) return;
    const toastId = toast.loading("Updating patient...");
    try {
      await updatePatient({ id: patient.id, data: values }).unwrap();
      toast.success("Patient updated successfully", { id: toastId });
      onOpenChange(false);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not update patient", {
        id: toastId,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit patient</DialogTitle>
          <DialogDescription>
            Update this patient's information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="patient-name">Full name</Label>
            <Input id="patient-name" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="patient-condition">Condition</Label>
            <Input
              id="patient-condition"
              placeholder="e.g. Hypertension"
              {...register("condition")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="patient-phone">Phone</Label>
            <Input id="patient-phone" {...register("phone")} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="patient-address">Address</Label>
            <Input id="patient-address" {...register("address")} />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#128C84] hover:bg-[#0F766E] text-white"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Save changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
