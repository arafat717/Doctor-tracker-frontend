/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Edit, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { FieldValues } from "react-hook-form";
import Form from "@/components/Common/Form/Form";
import NInput from "@/components/Common/Form/NInput";
import NPhone from "@/components/Common/Form/NPhone";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  useGetSinglePatientQuery,
  useUpdatePatientMutation,
} from "@/redux/api/patientApi";

// Validation schema matching patient fields
export const updatePatientValidationSchema = z.object({
  name: z
    .string( "Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  age: z.coerce
    .number( "Age must be a number")
    .min(1, "Age must be greater than 0")
    .max(120, "Please enter a valid age"),
  email: z
    .string( "Email is required" )
    .email("Please provide a valid email address"),
  phone: z.string( "Phone is required" ),
  address: z
    .string( "Address is required" )
    .min(2, "Address is required")
    .max(200, "Address must not exceed 200 characters"),
  condition: z
    .string( "Condition is required" )
    .min(2, "Condition is required")
    .max(100, "Condition must not exceed 100 characters"),
});

export function EditPatient({ id }: { id: string }) {
  const [open, setOpen] = useState(false);

  // Query only runs when modal is opened to optimize network requests
  const { data: singlePatient, isLoading: isFetchingPatient } =
    useGetSinglePatientQuery(id, {
      skip: !open,
    }) as any;

  const [updatePatient, { isLoading: isUpdating }] = useUpdatePatientMutation();

  const patient = singlePatient?.data;

  // Pre-fill values when data finishes fetching
  const defaultValues = {
    name: patient?.name || "",
    email: patient?.email || "",
    age: patient?.age ? String(patient?.age) : "",
    phone: patient?.phone || "",
    address: patient?.address || "",
    condition: patient?.condition || "",
  };

  const handleSubmit = async (data: FieldValues) => {
    const toastId = toast.loading("Updating patient details...");

    // Payload formatted to match RTK Query mutation expecting { id, data }
    const payload = {
      id,
      data: {
        name: data.name,
        age: Number(data.age),
        email: data.email,
        phone: data.phone,
        address: data.address,
        condition: data.condition,
      },
    };

    try {
      const res: any = await updatePatient(payload);

      if (res?.data) {
        toast.success(res.data?.message || "Patient updated successfully!", {
          id: toastId,
        });
        setOpen(false); // Close modal on success
      } else {
        toast.error(res?.error?.data?.message || "Failed to update patient", {
          id: toastId,
        });
      }
    } catch (err: any) {
      toast.error(err?.message || "An unexpected error occurred", {
        id: toastId,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-500 hover:text-[#128C84] hover:bg-[#128C84]/10 rounded-lg transition-colors"
          title="Edit Patient"
        >
          <Edit className="w-4 h-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Patient Details</DialogTitle>
          <DialogDescription>
            Update the patient information below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>

        {isFetchingPatient ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-[#128C84]" />
            <p className="text-xs">Loading patient info...</p>
          </div>
        ) : (
          <Form
            onSubmit={handleSubmit}
            resolver={zodResolver(updatePatientValidationSchema)}
            defaultValues={defaultValues}
          >
            <div className="grid gap-4 py-2">
              <NInput
                type="text"
                name="name"
                placeholder="e.g. Albi Hossen"
                label="Patient Name"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <NInput
                  type="number"
                  name="age"
                  placeholder="e.g. 25"
                  label="Age"
                />
                <NInput
                  type="email"
                  name="email"
                  placeholder="e.g. email@gmail.com"
                  label="Patient Email"
                />
              </div>
              <NPhone
                name="phone"
                placeholder="Phone Number"
                label="Phone Number"
                defaultCountry="bd"
              />
              <NInput
                type="text"
                name="condition"
                placeholder="e.g. Fever"
                label="Medical Condition"
              />
              <NInput
                type="text"
                name="address"
                placeholder="e.g. Chattogram, Bangladesh"
                label="Address"
              />
            </div>

            <DialogFooter className="mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isUpdating}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isUpdating}
                className="bg-[#128C84] hover:bg-[#2f948d] min-w-[120px]"
              >
                {isUpdating ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </div>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </DialogFooter>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
