"use client";

import React from "react";
import {
  Building2,
  Mail,
  Phone,
  Users,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IDoctor } from "@/src/types/Doctor.types";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

interface DoctorsTableProps {
  doctors: IDoctor[];
  onViewPatients: (doctor: IDoctor) => void;
  onEdit: (doctor: IDoctor) => void;
  onDelete: (doctor: IDoctor) => void;
}

export default function DoctorsTable({
  doctors,
  onViewPatients,
  onEdit,
  onDelete,
}: DoctorsTableProps) {
  if (doctors.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-10 text-center">
        <Users className="w-8 h-8 text-[#CBD5E1] mx-auto mb-3" />
        <p className="text-sm font-medium text-[#111827]">No doctors found</p>
        <p className="text-xs text-[#6B7280] mt-1">
          Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
      {/* Mobile / tablet cards (below md) */}
      <div className="md:hidden divide-y divide-[#F1F5F9]">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#128C84] to-[#0F766E] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {initials(doctor.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#111827] text-sm truncate">
                  {doctor.name}
                </p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#128C84]/10 text-[#128C84]">
                  {doctor.specialization}
                </span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F5F9] shrink-0"
                    aria-label="Doctor actions"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onViewPatients(doctor)}>
                    <Eye className="w-4 h-4 mr-2" /> View patients
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(doctor)}>
                    <Pencil className="w-4 h-4 mr-2" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onDelete(doctor)}
                    className="text-red-600 focus:text-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs text-[#6B7280]">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{doctor.hospital}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                {doctor.phone}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onViewPatients(doctor)}
              className="mt-3 w-full text-left text-xs font-medium text-[#128C84] flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              {doctor._count?.patients ?? 0} assigned patients
            </button>
          </div>
        ))}
      </div>

      {/* Desktop table (md and up) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] text-[#6B7280] font-medium border-b border-[#E5E7EB]">
            <tr>
              <th className="py-3 px-5">Doctor</th>
              <th className="py-3 px-5">Specialization</th>
              <th className="py-3 px-5">Hospital</th>
              <th className="py-3 px-5">Contact</th>
              <th className="py-3 px-5 text-right">Patients</th>
              <th className="py-3 px-5 w-10" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {doctors.map((doctor) => (
              <tr
                key={doctor.id}
                className="hover:bg-[#F8FAFC] transition-colors"
              >
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#128C84] to-[#0F766E] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {initials(doctor.name)}
                    </div>
                    <span className="font-semibold text-[#111827]">
                      {doctor.name}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-5">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#128C84]/10 text-[#128C84]">
                    {doctor.specialization}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-[#6B7280]">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{doctor.hospital}</span>
                  </div>
                </td>
                <td className="py-3.5 px-5 text-[#6B7280]">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate max-w-[180px]">
                        {doctor.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      {doctor.phone}
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => onViewPatients(doctor)}
                    className="font-bold text-[#111827] hover:text-[#128C84] transition-colors"
                  >
                    {doctor._count?.patients ?? 0}
                  </button>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F5F9]"
                        aria-label="Doctor actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewPatients(doctor)}>
                        <Eye className="w-4 h-4 mr-2" /> View patients
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(doctor)}>
                        <Pencil className="w-4 h-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(doctor)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}