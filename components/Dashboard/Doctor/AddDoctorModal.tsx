/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
import { useState } from "react";
import { Plus } from "lucide-react";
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
import { useAddPatientToDoctorMutation } from "@/redux/api/doctorApi";
import { toast } from "sonner";

// Validation schema matching patient fields
export const createPatientValidationSchema = z.object({
  name: z
    .string("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  age: z.coerce
    .number("Age must be a number")
    .min(1, "Age must be greater than 0")
    .max(120, "Please enter a valid age"),
  email: z
    .string("Email is required")
    .email("Please provide a valid email address"),
  phone: z.string("Phone is required"),
  address: z
    .string("Address is required")
    .min(2, "Address is required")
    .max(200, "Address must not exceed 200 characters"),
  condition: z
    .string("Condition is required")
    .min(2, "Condition is required")
    .max(100, "Condition must not exceed 100 characters"),
});

export function AddPatient({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [addPatientToDoctor] = useAddPatientToDoctorMutation();

  const handleSubmit = async (data: FieldValues) => {
    const toastId = toast.loading("Adding patient...");

    // Format payload to match RTK Query endpoint expecting { id, patientData }
    const payload = {
      id: id,
      patientData: {
        name: data.name,
        age: Number(data.age),
        email: data.email,
        phone: data.phone,
        address: data.address,
        condition: data.condition,
      },
    };

    try {
      const res = await addPatientToDoctor(payload);

      if (res?.data) {
        toast.success(
          (res.data as any)?.message || "Patient added successfully!",
          { id: toastId },
        );
        setOpen(false); // Closes dialog on success
      } else {
        toast.error(
          (res?.error as any)?.data?.message || "Failed to add patient",
          {
            id: toastId,
          },
        );
      }
    } catch (err: any) {
      toast.error(err?.message || "An error occurred", { id: toastId });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="inline-flex items-center gap-2 rounded-lg bg-[#128C84] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#02423d] hover:shadow-md active:scale-95">
          <Plus size={18} strokeWidth={2.5} />
          Add Patient
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Patient</DialogTitle>
          <DialogDescription>
            Enter the details of the new patient below to assign them to this
            doctor.
          </DialogDescription>
        </DialogHeader>

        <Form
          onSubmit={handleSubmit}
          resolver={zodResolver(createPatientValidationSchema)}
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
            <Button type="submit" className="bg-[#128C84] hover:bg-[#2f948d]">
              Save Patient
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
