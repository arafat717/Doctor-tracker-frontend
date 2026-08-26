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
import { useCreateDoctorMutation } from "@/redux/api/doctorApi";
import { toast } from "sonner";

export const createDoctorValidationSchema = z.object({
  name: z
    .string("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string("Email is required")
    .email("Please provide a valid email address"),
  phone: z.string("Phone is required"),
  specialization: z
    .string("Specialization is required")
    .min(2, "Specialization is required")
    .max(100, "Specialization must not exceed 100 characters"),
});

export function AddDoctorModal() {
  const [open, setOpen] = useState(false);
  const [addDoctor] = useCreateDoctorMutation();

  const handleSubmti = async (data: FieldValues) => {
    const toastId = toast.loading("Adding...");
    try {
      const res = await addDoctor(data);
      console.log("res==>", res);
      if (res.data) {
        toast.success(
          (res.data as any)?.message || "Doctor added successfully!",
          { id: toastId },
        );
        setOpen(false); // Closes the dialog on success
      } else {
        toast.error(
          (res?.error as any)?.message || "Failed to add doctor",
          { id: toastId },
        );
      }
    } catch (err: any) {
      toast.error(err?.message || "An error occurred", { id: toastId });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="inline-flex items-center gap-2 rounded-lg bg-[#128C84] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#02423d] hover:shadow-md active:scale-95">
          <Plus size={18} strokeWidth={2.5} />
          Add Doctor
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Doctor</DialogTitle>
          <DialogDescription>
            Enter the details of the new doctor below. Click save when you're
            done.
          </DialogDescription>
        </DialogHeader>

        <Form
          onSubmit={handleSubmti}
          resolver={zodResolver(createDoctorValidationSchema)}
        >
          <div className="grid gap-4 py-2">
            <NInput
              type="text"
              name="name"
              placeholder="Name"
              label="Doctor Name"
            />
            <NInput
              type="email"
              name="email"
              placeholder="Email"
              label="Doctor Email"
            />
            <NPhone
              name="phone"
              placeholder="Phone Number"
              label="Phone Number"
              defaultCountry="bd"
            />
            <NInput
              type="text"
              name="specialization"
              placeholder="Specialization"
              label="Specialization"
            />
          </div>

          <DialogFooter className="mt-4">
            <Button type="submit" className="bg-[#128C84] hover:bg-[#2f948d]">
              Save Doctor
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
