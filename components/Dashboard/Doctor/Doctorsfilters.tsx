"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface AdvancedFilters {
  specialization: string;
  hospital: string;
  startDate: string;
  endDate: string;
}

export const emptyAdvancedFilters: AdvancedFilters = {
  specialization: "",
  hospital: "",
  startDate: "",
  endDate: "",
};

interface DoctorsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  filters: AdvancedFilters;
  onFiltersChange: (filters: AdvancedFilters) => void;
}

export default function DoctorsFilters({
  search,
  onSearchChange,
  filters,
  onFiltersChange,
}: DoctorsFiltersProps) {
  const [draft, setDraft] = useState<AdvancedFilters>(filters);
  const [open, setOpen] = useState(false);

  const activeCount = Object.values(filters).filter(Boolean).length;

  const applyFilters = () => {
    onFiltersChange(draft);
    setOpen(false);
  };

  const clearFilters = () => {
    setDraft(emptyAdvancedFilters);
    onFiltersChange(emptyAdvancedFilters);
    setOpen(false);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search doctors by name, specialization, hospital, or email..."
          className="pl-9"
        />
      </div>

      <Popover
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (o) setDraft(filters);
        }}
      >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="relative shrink-0 border-[#E5E7EB]"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
            {activeCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center h-4 w-4 rounded-full bg-[#128C84] text-white text-[10px] font-semibold">
                {activeCount}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#111827]">
              Filter doctors
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-[#6B7280] hover:text-red-600 flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="filter-specialization">Specialization</Label>
            <Input
              id="filter-specialization"
              placeholder="e.g. Cardiology"
              value={draft.specialization}
              onChange={(e) =>
                setDraft((d) => ({ ...d, specialization: e.target.value }))
              }
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="filter-hospital">Hospital</Label>
            <Input
              id="filter-hospital"
              placeholder="e.g. City General"
              value={draft.hospital}
              onChange={(e) =>
                setDraft((d) => ({ ...d, hospital: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="filter-start">Joined after</Label>
              <Input
                id="filter-start"
                type="date"
                value={draft.startDate}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, startDate: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="filter-end">Joined before</Label>
              <Input
                id="filter-end"
                type="date"
                value={draft.endDate}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, endDate: e.target.value }))
                }
              />
            </div>
          </div>

          <Button
            type="button"
            onClick={applyFilters}
            className="w-full bg-[#128C84] hover:bg-[#0F766E] text-white"
          >
            Apply filters
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
