/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import DoctorsFilters, { AdvancedFilters, emptyAdvancedFilters } from "./Doctorsfilters";
import { IDoctor } from "@/src/types/Doctor.types";
import { useDeleteDoctorMutation, useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import { useDebounce } from "@/src/utils/useDebounce";
import { buildQueryArgs } from "@/src/utils/buildQueryArgs";
import DoctorsTableSkeleton from "./Doctorstableskeleton";
import DoctorsTable from "./Doctorstable";
import Pagination from "@/components/Common/Pagination";
import DoctorFormDialog from "./Doctorformdialog";
import DoctorPatientsDialog from "./Doctorpatientsdialog";
import ConfirmDialog from "./Confirmdialog";




const PAGE_LIMIT = 10;

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [advancedFilters, setAdvancedFilters] =
    useState<AdvancedFilters>(emptyAdvancedFilters);
  const [page, setPage] = useState(1);

  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<IDoctor | null>(null);

  const [patientsDialogDoctor, setPatientsDialogDoctor] =
    useState<IDoctor | null>(null);

  const [doctorToDelete, setDoctorToDelete] = useState<IDoctor | null>(null);
  const [deleteDoctor, { isLoading: isDeleting }] = useDeleteDoctorMutation();

  const debouncedSearch = useDebounce(search, 400);

  // Reset to page 1 whenever the search term or filters change,
  // otherwise a user could get stuck on an empty page 4.
  const queryArgs = useMemo(
    () =>
      buildQueryArgs({
        search: debouncedSearch,
        specialization: advancedFilters.specialization,
        hospital: advancedFilters.hospital,
        startDate: advancedFilters.startDate,
        endDate: advancedFilters.endDate,
        page,
        limit: PAGE_LIMIT,
      }),
    [debouncedSearch, advancedFilters, page],
  );

  const { data, isLoading, isFetching } = useGetAllDoctorsQuery(queryArgs) as any;

  const doctors: IDoctor[] = data?.data ?? [];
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

  const handleFiltersChange = (filters: AdvancedFilters) => {
    setAdvancedFilters(filters);
    setPage(1);
  };

  const openCreateDialog = () => {
    setEditingDoctor(null);
    setFormDialogOpen(true);
  };

  const openEditDialog = (doctor: IDoctor) => {
    setEditingDoctor(doctor);
    setFormDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!doctorToDelete) return;
    const toastId = toast.loading("Deleting doctor...");
    try {
      await deleteDoctor(doctorToDelete.id).unwrap();
      toast.success("Doctor deleted successfully", { id: toastId });
      setDoctorToDelete(null);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not delete doctor", {
        id: toastId,
      });
    }
  };

  const showSkeleton = isLoading;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#111827]">
            Doctors
          </h1>
          <p className="text-sm text-[#6B7280] mt-0.5">
            Manage doctor profiles and their assigned patients.
          </p>
        </div>
        <Button
          onClick={openCreateDialog}
          className="bg-[#128C84] hover:bg-[#0F766E] text-white shrink-0"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add new doctor
        </Button>
      </div>

      {/* Search + filters */}
      <DoctorsFilters
        search={search}
        onSearchChange={handleSearchChange}
        filters={advancedFilters}
        onFiltersChange={handleFiltersChange}
      />

      {/* Table */}
      {showSkeleton ? (
        <DoctorsTableSkeleton />
      ) : (
        <div
          className={
            isFetching ? "opacity-60 transition-opacity" : "transition-opacity"
          }
        >
          <DoctorsTable
            doctors={doctors}
            onViewPatients={setPatientsDialogDoctor}
            onEdit={openEditDialog}
            onDelete={setDoctorToDelete}
          />
        </div>
      )}

      {/* Pagination */}
      {!showSkeleton && <Pagination meta={meta} onPageChange={setPage} />}

      {/* Create / edit doctor */}
      <DoctorFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        doctor={editingDoctor}
      />

      {/* Patients for a doctor */}
      <DoctorPatientsDialog
        open={Boolean(patientsDialogDoctor)}
        onOpenChange={(open) => !open && setPatientsDialogDoctor(null)}
        doctorId={patientsDialogDoctor?.id ?? null}
        doctorName={patientsDialogDoctor?.name}
      />

      {/* Delete doctor confirmation */}
      <ConfirmDialog
        open={Boolean(doctorToDelete)}
        onOpenChange={(open) => !open && setDoctorToDelete(null)}
        title="Delete this doctor?"
        description={`This will permanently remove ${doctorToDelete?.name ?? "this doctor"} and unassign their patients. This can't be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
