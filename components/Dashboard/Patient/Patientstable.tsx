"use client";

import React from "react";
import {
  Stethoscope,
  Phone,
  MapPin,
  Users,
  MoreVertical,
  Pencil,
  Trash2,
  CalendarDays,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IPatient } from "@/src/types/Patient.types";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface PatientsTableProps {
  patients: IPatient[];
  onEdit: (patient: IPatient) => void;
  onDelete: (patient: IPatient) => void;
}

export default function PatientsTable({
  patients,
  onEdit,
  onDelete,
}: PatientsTableProps) {
  if (patients.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-10 text-center">
        <Users className="w-8 h-8 text-[#CBD5E1] mx-auto mb-3" />
        <p className="text-sm font-medium text-[#111827]">No patients found</p>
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
        {patients.map((patient) => (
          <div key={patient.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#128C84] to-[#0F766E] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {initials(patient.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#111827] text-sm truncate">
                  {patient.name}
                </p>
                {patient.condition && (
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#128C84]/10 text-[#128C84]">
                    {patient.condition}
                  </span>
                )}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F5F9] shrink-0"
                    aria-label="Patient actions"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(patient)}>
                    <Pencil className="w-4 h-4 mr-2" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onDelete(patient)}
                    className="text-red-600 focus:text-red-600"
                  >
                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs text-[#6B7280]">
              {patient.doctor && (
                <span className="flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="truncate">
                    {patient.doctor.name} &middot;{" "}
                    {patient.doctor.specialization}
                  </span>
                </span>
              )}
              {patient.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  {patient.phone}
                </span>
              )}
              {patient.address && (
                <span className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="truncate">{patient.address}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#94A3B8]">
              <CalendarDays className="w-3 h-3" />
              Registered {formatDate(patient.createdAt)}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table (md and up) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] text-[#6B7280] font-medium border-b border-[#E5E7EB]">
            <tr>
              <th className="py-3 px-5">Patient</th>
              <th className="py-3 px-5">Condition</th>
              <th className="py-3 px-5">Doctor</th>
              <th className="py-3 px-5">Contact</th>
              <th className="py-3 px-5">Registered</th>
              <th className="py-3 px-5 w-10" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {patients.map((patient) => (
              <tr
                key={patient.id}
                className="hover:bg-[#F8FAFC] transition-colors"
              >
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#128C84] to-[#0F766E] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {initials(patient.name)}
                    </div>
                    <span className="font-semibold text-[#111827]">
                      {patient.name}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-5">
                  {patient.condition ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#128C84]/10 text-[#128C84]">
                      {patient.condition}
                    </span>
                  ) : (
                    <span className="text-[#94A3B8] text-xs">—</span>
                  )}
                </td>
                <td className="py-3.5 px-5 text-[#6B7280]">
                  {patient.doctor ? (
                    <div className="flex items-center gap-1.5">
                      <Stethoscope className="w-4 h-4 text-gray-400 shrink-0" />
                      <span className="truncate max-w-[180px]">
                        {patient.doctor.name}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[#94A3B8] text-xs">Unassigned</span>
                  )}
                </td>
                <td className="py-3.5 px-5 text-[#6B7280]">
                  <div className="space-y-0.5">
                    {patient.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        {patient.phone}
                      </div>
                    )}
                    {patient.address && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="truncate max-w-[180px]">
                          {patient.address}
                        </span>
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-3.5 px-5 text-[#6B7280] text-xs">
                  {formatDate(patient.createdAt)}
                </td>
                <td className="py-3.5 px-5 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F1F5F9]"
                        aria-label="Patient actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(patient)}>
                        <Pencil className="w-4 h-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(patient)}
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
