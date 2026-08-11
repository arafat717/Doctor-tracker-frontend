"use client";

import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import { LucideIcon } from "lucide-react";

type Props = {
  type: string;
  name: string;
  placeholder?: string;
  label?: string;
  icon?: LucideIcon;
};

const NInput = ({ type, name, placeholder, label, icon: Icon }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col mb-3 w-full">
          {label && (
            <label htmlFor={name} className="mb-1 font-medium text-sm">
              {label}
            </label>
          )}
          <div className="relative flex items-center">
            {Icon && (
              <div className="absolute left-3.5 z-10 text-gray-500 pointer-events-none flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <Input
              id={name}
              type={type}
              placeholder={placeholder}
              {...field}
              className={`w-full h-12 ${Icon ? "pl-11" : "pl-4"} pr-4`}
            />
          </div>
          {fieldState.error && (
            <p className="text-red-500 text-sm mt-1">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};

export default NInput;
