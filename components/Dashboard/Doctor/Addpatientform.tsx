/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddPatientToDoctorMutation } from "@/redux/api/doctorApi";

const patientSchema = z.object({
  name: z.string().trim().min(2, "Patient name is required"),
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

interface AddPatientFormProps {
  doctorId: string;
  onAdded?: () => void;
}

export default function AddPatientForm({
  doctorId,
  onAdded,
}: AddPatientFormProps) {
  const [addPatient, { isLoading }] = useAddPatientToDoctorMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: emptyValues,
  });

  const onSubmit = async (values: PatientFormValues) => {
    const toastId = toast.loading("Adding patient...");
    try {
      await addPatient({ id: doctorId, patientData: values }).unwrap();
      toast.success("Patient added successfully", { id: toastId });
      reset(emptyValues);
      onAdded?.();
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Could not add patient", {
        id: toastId,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-dashed border-[#CBD5E1] p-4 space-y-3"
    >
      <p className="text-sm font-semibold text-[#111827]">Add a patient</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="patient-name">Name</Label>
          <Input id="patient-name" placeholder="Full name" {...register("name")} />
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
          <Input id="patient-phone" placeholder="Optional" {...register("phone")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="patient-address">Address</Label>
          <Input
            id="patient-address"
            placeholder="Optional"
            {...register("address")}
          />
        </div>
      </div>

      <Button
        type="submit"
        size="sm"
        disabled={isLoading}
        className="bg-[#128C84] hover:bg-[#0F766E] text-white"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <Plus className="w-4 h-4 mr-1" /> Add patient
          </>
        )}
      </Button>
    </form>
  );
}