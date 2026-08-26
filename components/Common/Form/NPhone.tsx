/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { Controller, useFormContext } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
// @ts-ignore
import "react-phone-input-2/lib/style.css";

type Props = {
  name: string;
  label?: string;
  placeholder?: string;
  defaultCountry?: string;
};

const NPhone = ({ name, label, placeholder, defaultCountry = "bd" }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="mb-4 flex w-full flex-col gap-1">
          <label htmlFor={name} className="text-sm font-medium text-gray-700">
            {label}
          </label>

          <PhoneInput
            country={defaultCountry}
            value={field.value?.replace("+", "") || ""}
            onChange={(value) => {
              field.onChange(value ? `+${value}` : "");
            }}
            countryCodeEditable={false}
            disableCountryCode={false}
            enableSearch
            specialLabel=""
            inputProps={{
              name,
              id: name,
              placeholder: placeholder || "Enter phone number",
            }}
            containerClass="w-full"
            inputClass="min-w-full border border-gray-300 rounded-md px-3 py-6 focus:outline-none focus:ring-2 focus:ring-gray-300"
            buttonClass="border border-gray-300 rounded-l-md"
            dropdownClass="rounded-md shadow-lg"
          />

          {fieldState.error && (
            <p className="mt-1 text-sm text-red-500">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};

export default NPhone;
