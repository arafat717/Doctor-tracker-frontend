/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Mail,
  Phone,
  Calendar,
  Sparkles,
  Search,
  X,
  MapPin,
  Activity,
  User,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useGetDoctorsPatientsQuery,
  useGetSingleDoctorQuery,
} from "@/redux/api/doctorApi";
import Pagination from "@/components/Common/Pagination";
import { getInitials } from "@/src/utils/getInitials";
import DoctorsTableSkeleton from "./Doctorstableskeleton";
import ErrorPage from "./Error";
import { AddPatient } from "./AddDoctorModal";

export default function DoctorDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: singleDoctorResponse } = useGetSingleDoctorQuery(id) as any;

  // Safely extract doctor object
  const doctor = singleDoctorResponse?.data;

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Debounce search term by 500ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleDateChange = (dateValue: string) => {
    setSelectedDate(dateValue);
    setCurrentPage(1);
  };

  // Build query parameters for RTK Query
  const queryParams = [
    { name: "limit", value: 8 },
    { name: "page", value: String(currentPage) },
  ];

  if (debouncedSearch.trim()) {
    queryParams.push({ name: "searchTerm", value: debouncedSearch.trim() });
  }

  if (selectedDate) {
    queryParams.push({
      name: "createdAt",
      value: selectedDate,
    });
  }

  const { data, isLoading, isError } = useGetDoctorsPatientsQuery(
    { id, args: queryParams },
    { skip: !id },
  ) as any;

  // Extract patient records and pagination metadata safely from API response
  const patientData = data?.data?.data ?? [];
  const metaData = data?.data?.meta;
  console.log("meta data", metaData?.total);
  if (isLoading) {
    return <DoctorsTableSkeleton />;
  }

  if (isError) {
    return <ErrorPage />;
  }

  return (
    <div className="p-2 sm:p-2 lg:p-2 lg:pt-4 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-full">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Assigned Patients
            </h1>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84] px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" /> Doctor ID: {id?.slice(-6)}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Comprehensive directory of patients assigned to this practitioner.
          </p>
        </div>
      </div>

      {/* Doctor Info Card */}
      {doctor && (
        <Card className="border-slate-200/80 shadow-xs bg-white rounded-2xl overflow-hidden p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#128C84] to-[#2DD4BF] text-white flex items-center justify-center font-bold text-xl shadow-md shrink-0 ring-4 ring-[#128C84]/10">
              {getInitials(doctor.name)}
            </div>

            {/* Content Details */}
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {doctor.name}
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  {doctor.role || "DOCTOR"}
                </span>
              </div>

              {/* Contact Meta Info */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{doctor.email || "N/A"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{doctor.phone || "N/A"}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>
                    Joined:{" "}
                    {doctor.createdAt
                      ? new Date(doctor.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "N/A"}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <AddPatient id={id} />
            </div>
          </div>
        </Card>
      )}

      {/* Patient Table Card */}
      <Card className="border-slate-200/80 shadow-xs bg-white overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">
                Patient Records
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Showing {patientData.length} of{" "}
                {metaData?.total ?? patientData.length} patients
              </CardDescription>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Search Bar */}
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search by name, email, condition..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-8 h-9 text-xs rounded-xl border-slate-200 focus-visible:ring-[#128C84]"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Date Filter */}
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className="h-9 px-3 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#128C84]/20 focus:border-[#128C84]"
                />
              </div>

              {/* Clear Filters */}
              {(searchTerm || selectedDate) && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedDate("");
                    setCurrentPage(1);
                  }}
                  className="h-9 text-xs text-slate-500 hover:text-red-600 px-2"
                >
                  Clear filters
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-200/80">
                <tr>
                  <th className="py-4 px-6">PATIENT</th>
                  <th className="py-4 px-6">AGE</th>
                  <th className="py-4 px-6">CONDITION</th>
                  <th className="py-4 px-6">EMAIL</th>
                  <th className="py-4 px-6">PHONE</th>
                  <th className="py-4 px-6">ADDRESS</th>
                  <th className="py-4 px-6">ADDED DATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patientData.length > 0 ? (
                  patientData.map((patient: any) => (
                    <tr
                      key={patient._id}
                      className="group hover:bg-slate-50/80 transition-colors duration-200"
                    >
                      <td className="py-4 px-6 font-semibold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#128C84] to-[#2DD4BF] text-white flex items-center justify-center font-bold text-xs tracking-wider shadow-2xs shrink-0 ring-2 ring-[#128C84]/20">
                            {getInitials(patient.name)}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900">
                              {patient.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              ID: {patient._id?.slice(-6)}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600 font-medium">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {patient.age ? `${patient.age} yrs` : "N/A"}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                          <Activity className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="bg-amber-50 text-amber-700 border border-amber-200/60 px-2 py-0.5 rounded-md text-[11px]">
                            {patient.condition || "N/A"}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <span>{patient.email || "N/A"}</span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{patient.phone || "N/A"}</span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate max-w-[150px]">
                            {patient.address || "N/A"}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-500 font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {patient.createdAt
                              ? new Date(patient.createdAt).toLocaleDateString(
                                  "en-US",
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  },
                                )
                              : "N/A"}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-slate-400 font-medium"
                    >
                      No patient records match your search or filter parameters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {metaData?.total > 8 && (
        <Pagination
          currentPage={metaData?.page || currentPage}
          totalItem={metaData?.total}
          limit={8}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}
    </div>
  );
}
