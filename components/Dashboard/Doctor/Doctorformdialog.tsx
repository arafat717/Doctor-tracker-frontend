/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { IDoctor } from "@/src/types/Doctor.types";
import {
  useCreateDoctorMutation,
  useUpdateDoctorMutation,
} from "@/redux/api/doctorApi";

const doctorSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  specialization: z.string().trim().min(2, "Specialization is required"),
  hospital: z.string().trim().min(2, "Hospital is required"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Phone number looks too long"),
  email: z.string().trim().email("Enter a valid email address"),
});

type DoctorFormValues = z.infer<typeof doctorSchema>;

interface DoctorFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pass an existing doctor to edit; omit to create a new one. */
  doctor?: IDoctor | null;
}

const emptyValues: DoctorFormValues = {
  name: "",
  specialization: "",
  hospital: "",
  phone: "",
  email: "",
};

export default function DoctorFormDialog({
  open,
  onOpenChange,
  doctor,
}: DoctorFormDialogProps) {
  const isEditMode = Boolean(doctor);

  const [createDoctor, { isLoading: isCreating }] = useCreateDoctorMutation();
  const [updateDoctor, { isLoading: isUpdating }] = useUpdateDoctorMutation();
  const isSubmitting = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DoctorFormValues>({
    resolver: zodResolver(doctorSchema),
    defaultValues: emptyValues,
  });

  // Reset the form whenever the dialog opens, with the doctor's
  // current values in edit mode or blank fields in create mode.
  useEffect(() => {
    if (open) {
      reset(
        doctor
          ? {
              name: doctor.name,
              specialization: doctor.specialization,
              hospital: doctor.hospital,
              phone: doctor.phone,
              email: doctor.email,
            }
          : emptyValues,
      );
    }
  }, [open, doctor, reset]);

  const onSubmit = async (values: DoctorFormValues) => {
    const toastId = toast.loading(
      isEditMode ? "Updating doctor..." : "Adding doctor...",
    );

    try {
      if (isEditMode && doctor) {
        await updateDoctor({ id: doctor.id, data: values }).unwrap();
        toast.success("Doctor updated successfully", { id: toastId });
      } else {
        await createDoctor(values).unwrap();
        toast.success("Doctor added successfully", { id: toastId });
      }
      onOpenChange(false);
    } catch (err: any) {
      toast.error(err?.data?.message ?? "Something went wrong", {
        id: toastId,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? "Edit doctor" : "Add new doctor"}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? "Update this doctor's profile information."
              : "Enter the doctor's details to add them to the directory."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              placeholder="Dr. Jane Cooper"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="specialization">Specialization</Label>
              <Input
                id="specialization"
                placeholder="Cardiology"
                {...register("specialization")}
              />
              {errors.specialization && (
                <p className="text-xs text-red-500">
                  {errors.specialization.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hospital">Hospital</Label>
              <Input
                id="hospital"
                placeholder="City General"
                {...register("hospital")}
              />
              {errors.hospital && (
                <p className="text-xs text-red-500">
                  {errors.hospital.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              placeholder="+1 555 010 2020"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="jane.cooper@hospital.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#128C84] hover:bg-[#0F766E] text-white"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isEditMode ? (
                "Save changes"
              ) : (
                "Add doctor"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
