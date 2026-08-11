"use client";

import React, { useState } from "react";
import {
  Stethoscope,
  Plus,
  Search,
  Filter,
  Building2,
  Mail,
  Phone,
  MoreVertical,
  UserCheck,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Replace with your actual RTK Query hook
// import { useGetAllDoctorsQuery } from "@/redux/api/doctor.api";

// Demo Data (Fallback when API isn't connected yet)
const DEMO_DOCTORS = [
  {
    id: "56e76e37-f806-410f-b335-c0994cf322b6",
    name: "Dr. Jean-Luc Picart-Mendoza",
    email: "jean.mendoza@hospital.com",
    phone: "+1 (555) 234-5678",
    specialization: "Obstetrics & Gynecology",
    hospital: "Hôpital Sacré-Cœur",
    patientCount: 12,
    status: "Active",
    experience: "12 yrs",
  },
  {
    id: "33da5332-8261-4609-80ec-d18d7a28edf7",
    name: "Dr. A B",
    email: "ab.doctor@stjude.org",
    phone: "+1 (555) 987-6543",
    specialization: "Emergency Medicine",
    hospital: "St. Jude Medical Center",
    patientCount: 8,
    status: "Active",
    experience: "6 yrs",
  },
  {
    id: "99fa7111-1204-421f-a112-c0994cf111a1",
    name: "Dr. Sarah Jenkins",
    email: "s.jenkins@cardio.med",
    phone: "+1 (555) 456-7890",
    specialization: "Cardiology",
    hospital: "Metropolitan General Hospital",
    patientCount: 24,
    status: "Active",
    experience: "15 yrs",
  },
  {
    id: "12ba8822-9901-411a-b332-d1994cf222b2",
    name: "Dr. Marcus Vance",
    email: "m.vance@neuro.org",
    phone: "+1 (555) 321-6549",
    specialization: "Neurology",
    hospital: "CityCare Health Institute",
    patientCount: 0,
    status: "On Leave",
    experience: "8 yrs",
  },
];

export default function DoctorPage() {
  // Replace loading state with RTK Query: const { data, isLoading } = useGetAllDoctorsQuery(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");

  const doctors = DEMO_DOCTORS;

  // Filter logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpec =
      selectedSpecialization === "All" ||
      doc.specialization === selectedSpecialization;

    return matchesSearch && matchesSpec;
  });

  const specializations = [
    "All",
    ...Array.from(new Set(doctors.map((d) => d.specialization))),
  ];

  if (isLoading) {
    return <DoctorsPageSkeleton />;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
            Doctors Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280]">
            Manage healthcare practitioners, specializations, and assignments.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#128C84] hover:bg-[#0E6F69] text-white text-sm font-medium rounded-lg shadow-xs hover:shadow transition-all shrink-0">
          <Plus className="w-4 h-4" />
          <span>Add New Doctor</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="border-[#E5E7EB] shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Practitioners
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <Stethoscope className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {doctors.length}
            </div>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <UserCheck className="w-3.5 h-3.5" /> Registered Doctors
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#E5E7EB] shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Specializations
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <Award className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {specializations.length - 1}
            </div>
            <p className="text-xs text-[#128C84] font-medium flex items-center gap-1 mt-1">
              Active Medical Fields
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#E5E7EB] shadow-xs sm:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Partner Hospitals
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <Building2 className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {new Set(doctors.map((d) => d.hospital)).size}
            </div>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              Connected Facilities
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border-[#E5E7EB] p-4">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search doctor, email, hospital..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 border-[#E5E7EB] focus-visible:ring-[#128C84]"
            />
          </div>

          {/* Specialization Filter Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-gray-500 shrink-0" />
            <select
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="w-full sm:w-48 h-10 px-3 bg-white border border-[#E5E7EB] rounded-md text-xs sm:text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#128C84]"
            >
              {specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec === "All" ? "All Specializations" : spec}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Doctors Directory Table / Responsive Grid */}
      <Card className="border-[#E5E7EB] overflow-hidden">
        <CardHeader className="border-b border-[#F1F5F9]">
          <CardTitle className="text-base font-semibold text-[#111827]">
            Active Doctors ({filteredDoctors.length})
          </CardTitle>
          <CardDescription className="text-xs text-[#6B7280]">
            Complete list of registered doctors and their current status
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop & Tablet Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] text-[#6B7280] font-medium border-b border-[#E5E7EB]">
                <tr>
                  <th className="py-3.5 px-5">Doctor Name</th>
                  <th className="py-3.5 px-5">Specialization</th>
                  <th className="py-3.5 px-5">Hospital / Facility</th>
                  <th className="py-3.5 px-5">Contact</th>
                  <th className="py-3.5 px-5 text-center">Status</th>
                  <th className="py-3.5 px-5 text-right">Patients</th>
                  <th className="py-3.5 px-5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredDoctors.map((doc) => (
                  <tr
                    key={doc.id}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[#111827]">
                        {doc.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        Exp: {doc.experience}
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-[#374151]">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#128C84]/10 text-[#128C84]">
                        {doc.specialization}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-[#6B7280]">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="truncate max-w-[200px]">
                          {doc.hospital}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-xs text-[#6B7280] space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        <span>{doc.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span>{doc.phone}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          doc.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-bold text-[#111827]">
                      {doc.patientCount}
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="p-1 rounded-md hover:bg-gray-100 focus:outline-none">
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-36">
                          <DropdownMenuItem className="text-xs cursor-pointer">
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-xs cursor-pointer">
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-xs text-red-600 cursor-pointer">
                            Remove
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="block md:hidden divide-y divide-[#F1F5F9]">
            {filteredDoctors.map((doc) => (
              <div key={doc.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-[#111827] text-sm">
                      {doc.name}
                    </h3>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#128C84]/10 text-[#128C84]">
                      {doc.specialization}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                      doc.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-[#6B7280]">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{doc.hospital}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{doc.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{doc.phone}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs">
                  <span className="text-gray-500">
                    Assigned Patients:{" "}
                    <strong className="text-[#111827]">
                      {doc.patientCount}
                    </strong>
                  </span>
                  <button className="text-[#128C84] font-medium hover:underline">
                    Manage Doctor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between text-xs text-[#6B7280] pt-2">
        <span>
          Showing <strong>1-{filteredDoctors.length}</strong> of{" "}
          <strong>{filteredDoctors.length}</strong> doctors
        </span>
        <div className="flex items-center gap-1">
          <button
            disabled
            className="p-1.5 rounded-md border border-[#E5E7EB] bg-white disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            disabled
            className="p-1.5 rounded-md border border-[#E5E7EB] bg-white disabled:opacity-50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Skeleton Component for Doctor Page Loading
function DoctorsPageSkeleton() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-5 border-[#E5E7EB]">
            <Skeleton className="h-4 w-24 mb-3" />
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-3 w-32" />
          </Card>
        ))}
      </div>

      <Card className="p-4 border-[#E5E7EB]">
        <Skeleton className="h-10 w-full" />
      </Card>

      <Card className="p-5 border-[#E5E7EB] space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-64 w-full" />
      </Card>
    </div>
  );
}
