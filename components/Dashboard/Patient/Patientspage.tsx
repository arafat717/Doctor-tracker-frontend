/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import  { useMemo, useState } from "react"; 
import { toast } from "sonner";
import PatientsFilters, { emptyPatientFilters,  } from "./Patientsfilters";
import { PatientAdvancedFilters } from "./Patientsfilters";
import { IPatient } from "@/src/types/Patient.types";
import { useDeletePatientMutation, useGetAllPatientsQuery } from "@/redux/api/patientApi";
import { useDebounce } from "@/src/utils/useDebounce";
import { buildQueryArgs } from "@/src/utils/buildQueryArgs";
import PatientsTableSkeleton from "./Patientstableskeleton";
import PatientsTable from "./Patientstable";
import Pagination from "@/components/Common/Pagination";
import PatientFormDialog from "./Patientformdialog";
import ConfirmDialog from "../Doctor/Confirmdialog";





const PAGE_LIMIT = 10;

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const [advancedFilters, setAdvancedFilters] =
    useState<PatientAdvancedFilters>(emptyPatientFilters);
  const [page, setPage] = useState(1);

  const [editingPatient, setEditingPatient] = useState<IPatient | null>(null);
  const [patientToDelete, setPatientToDelete] = useState<IPatient | null>(null);

  const [deletePatient, { isLoading: isDeleting }] = useDeletePatientMutation();

  const debouncedSearch = useDebounce(search, 400);

  const queryArgs = useMemo(
    () =>
      buildQueryArgs({
        search: debouncedSearch,
        condition: advancedFilters.condition,
        startDate: advancedFilters.startDate,
        endDate: advancedFilters.endDate,
        page,
        limit: PAGE_LIMIT,
      }),
    [debouncedSearch, advancedFilters, page],
  );

  const { data, isLoading, isFetching } = useGetAllPatientsQuery(queryArgs) as any;

  const patients: IPatient[] = data?.data ?? [];
  const meta = data?.meta ?? {
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    totalPages: 1,
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFiltersChange = (filters: PatientAdvancedFilters) => {
    setAdvancedFilters(filters);
    setPage(1);
  };

  const handleDelete = async () => {
    if (!patientToDelete) return;
    const toastId = toast.loading("Deleting patient...");
    try {
      await deletePatient(patientToDelete.id).unwrap();
      toast.success("Patient deleted successfully", { id: toastId });
      setPatientToDelete(null);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not delete patient", {
        id: toastId,
      });
    }
  };

  const showSkeleton = isLoading;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#111827]">
          Patients
        </h1>
        <p className="text-sm text-[#6B7280] mt-0.5">
          Browse, search, and manage every patient across all doctors.
        </p>
      </div>

      {/* Search + filters */}
      <PatientsFilters
        search={search}
        onSearchChange={handleSearchChange}
        filters={advancedFilters}
        onFiltersChange={handleFiltersChange}
      />

      {/* Table */}
      {showSkeleton ? (
        <PatientsTableSkeleton />
      ) : (
        <div
          className={
            isFetching ? "opacity-60 transition-opacity" : "transition-opacity"
          }
        >
          <PatientsTable
            patients={patients}
            onEdit={setEditingPatient}
            onDelete={setPatientToDelete}
          />
        </div>
      )}

      {/* Pagination */}
      {!showSkeleton && <Pagination meta={meta} onPageChange={setPage} />}

      {/* Edit patient */}
      <PatientFormDialog
        open={Boolean(editingPatient)}
        onOpenChange={(open) => !open && setEditingPatient(null)}
        patient={editingPatient}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(patientToDelete)}
        onOpenChange={(open) => !open && setPatientToDelete(null)}
        title="Delete this patient?"
        description={`This will permanently remove ${patientToDelete?.name ?? "this patient"} from the system. This can't be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
