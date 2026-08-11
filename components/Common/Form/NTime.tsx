/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import * as React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ClockIcon } from "lucide-react";

// Optional: If you want a time picker library, you can use react-time-picker or create your own dropdown.

type Props = {
    name: string;
    label: string;
    placeholder?: string;
};

const NTime = ({ name, label, placeholder }: Props) => {
    const { control } = useFormContext();
    const [open, setOpen] = React.useState(false);
    const [time, setTime] = React.useState<string | undefined>(undefined);

    // Generate times in 30-min intervals (optional)
    const times = Array.from({ length: 48 }, (_, i) => {
        const h = Math.floor(i / 2);
        const m = i % 2 === 0 ? "00" : "30";
        return `${h.toString().padStart(2, "0")}:${m}`;
    });

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1 mb-4">
                    <Label htmlFor={name}>{label}</Label>
                    <div>
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    id={name}
                                    className="w-full justify-between font-normal"
                                >
                                    {field.value || placeholder || "Select time"}
                                    <ClockIcon className="ml-2 h-4 w-4" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48 max-h-60 overflow-auto p-2" align="start">
                                <div className="flex flex-col gap-1">
                                    {times.map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            className="text-left px-2 py-1 rounded hover:bg-gray-100"
                                            onClick={() => {
                                                field.onChange(t);
                                                setTime(t);
                                                setOpen(false);
                                            }}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </PopoverContent>
                        </Popover>
                    </div>
                    {fieldState.error && (
                        <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                </div>
            )}
        />
    );
};

export default NTime;
