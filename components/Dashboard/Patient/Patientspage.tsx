/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Calendar,
  Sparkles,
  Search,
  X,
  Stethoscope,
  MapPin,
  Edit,
  Trash2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  useDeletePatientMutation,
  useGetAllPatientsQuery,
} from "@/redux/api/patientApi";
import PatientsTableSkeleton from "./Patientstableskeleton";
import Pagination from "@/components/Common/Pagination";
import { getInitials } from "@/src/utils/getInitials";
import { toast } from "sonner";
import { IPatient } from "@/src/types/Patient.types";
import { EditPatient } from "./EditPatientModal";

const PAGE_LIMIT = 8;

export default function PatientsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // State to hold patient targeted for deletion
  const [patientToDelete, setPatientToDelete] = useState<IPatient | null>(null);

  const [deletePatient, { isLoading: isDeleting }] = useDeletePatientMutation();

  // Debounce search term by 500ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleDateChange = (dateValue: string) => {
    setSelectedDate(dateValue);
    setCurrentPage(1);
  };

  const queryParams: { name: string; value: any }[] = [
    { name: "limit", value: PAGE_LIMIT },
    { name: "page", value: String(currentPage) },
  ];

  if (debouncedSearch.trim()) {
    queryParams.push({ name: "searchTerm", value: debouncedSearch.trim() });
  }

  if (selectedDate) {
    queryParams.push({
      name: "createdAt",
      value: selectedDate,
    });
  }

  const { data, isLoading, isError } = useGetAllPatientsQuery(
    queryParams,
  ) as any;

  const patientData: IPatient[] = data?.data?.data ?? data?.data ?? [];
  const metaData = data?.data?.meta ?? data?.meta;

  // Triggers deletion after modal confirmation
  const confirmDelete = async () => {
    if (!patientToDelete) return;

    const id = patientToDelete.id || (patientToDelete as any)._id;
    if (!id) return;

    const toastId = toast.loading("Deleting patient...");
    try {
      await deletePatient(id).unwrap();
      toast.success("Patient deleted successfully", { id: toastId });
      setPatientToDelete(null);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not delete patient", {
        id: toastId,
      });
    }
  };

  if (isLoading) {
    return <PatientsTableSkeleton />;
  }

  if (isError) {
    return (
      <div className="p-8 text-center text-red-500 font-medium">
        Failed to load patients data. Please try again.
      </div>
    );
  }

  return (
    <>
      <div className="p-2 sm:p-2 lg:p-2 lg:pt-4 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Patients Directory
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84] px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> All Records
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Browse, search, and manage every patient registered across the
              system.
            </p>
          </div>
        </div>

        {/* Table Card */}
        <Card className="border-slate-200/80 shadow-xs bg-white overflow-hidden rounded-2xl">
          <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-base font-bold text-slate-900">
                  Registered Patients
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Showing {patientData.length} of{" "}
                  {metaData?.total ?? patientData.length} patients
                </CardDescription>
              </div>

              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, condition..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-8 h-9 text-xs rounded-xl border-slate-200 focus-visible:ring-[#128C84]"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="relative">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="h-9 px-3 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#128C84]/20 focus:border-[#128C84]"
                  />
                </div>

                {(searchTerm || selectedDate) && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedDate("");
                      setCurrentPage(1);
                    }}
                    className="h-9 text-xs text-slate-500 hover:text-red-600 px-2"
                  >
                    Clear filters
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-200/80">
                  <tr>
                    <th className="py-4 px-6">PATIENT</th>
                    <th className="py-4 px-6">CONDITION</th>
                    <th className="py-4 px-6">EMAIL</th>
                    <th className="py-4 px-6">PHONE</th>
                    <th className="py-4 px-6">ADDRESS</th>
                    <th className="py-4 px-6">JOINED DATE</th>
                    <th className="py-4 px-6 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patientData.length > 0 ? (
                    patientData.map((patient: any) => (
                      <tr
                        key={patient.id || patient._id}
                        className="group hover:bg-slate-50/80 transition-colors duration-200"
                      >
                        <td className="py-4 px-6 font-semibold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#128C84] to-[#2DD4BF] text-white flex items-center justify-center font-bold text-xs tracking-wider shadow-2xs shrink-0 ring-2 ring-[#128C84]/20">
                              {getInitials(patient.name || "P")}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900">
                                {patient.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                Age: {patient.age || "N/A"}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Stethoscope className="w-3.5 h-3.5 text-slate-400" />
                            <span>{patient.condition || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{patient.email || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            <span>{patient.phone || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{patient.address || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-500 font-medium">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>
                              {patient.createdAt
                                ? new Date(
                                    patient.createdAt,
                                  ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })
                                : "N/A"}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <EditPatient id={patient._id} />
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setPatientToDelete(patient)}
                              className="h-8 w-8 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Patient"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-12 text-center text-slate-400 font-medium"
                      >
                        No patients matching your search/filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {metaData?.total > PAGE_LIMIT && (
        <Pagination
          currentPage={metaData?.page || currentPage}
          totalItem={metaData?.total}
          limit={PAGE_LIMIT}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <AlertDialog
        open={Boolean(patientToDelete)}
        onOpenChange={(open) => !open && setPatientToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you really sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete{" "}
              <span className="font-semibold text-slate-900">
                {patientToDelete?.name}
              </span>
              's record from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isDeleting ? "Deleting..." : "Delete Patient"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
