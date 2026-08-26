/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Calendar,
  Sparkles,
  ArrowRight,
  Search,
  X,
  Plus,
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
import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import DoctorsTableSkeleton from "./Doctorstableskeleton";
import Pagination from "@/components/Common/Pagination";
import { getInitials } from "@/src/utils/getInitials";
import ErrorPage from "./Error";
import { AddDoctorModal } from "./Addpatientform";
import Link from "next/link";

export default function DoctorsPage() {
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

  // Build query params array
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

  const { data, isLoading, isError } = useGetAllDoctorsQuery(
    queryParams,
  ) as any;

  const doctorData = data?.data?.data ?? [];
  const metaData = data?.data?.meta;

  if (isLoading) {
    return <DoctorsTableSkeleton />;
  }

  if (isError) {
    return <ErrorPage />;
  }

  return (
    <>
      <div className="p-2 sm:p-2 lg:p-2 lg:pt-4 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Doctors Directory
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84] px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> Active Roster
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Overview of all registered medical practitioners and contact
              details.
            </p>
          </div>
          <div>
            <AddDoctorModal />
          </div>
        </div>

        {/* Table Card */}
        <Card className="border-slate-200/80 shadow-xs bg-white overflow-hidden rounded-2xl">
          <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-base font-bold text-slate-900">
                  Registered Practitioners
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Showing {doctorData.length} of{" "}
                  {metaData?.total ?? doctorData.length} doctors
                </CardDescription>
              </div>

              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Search Bar */}
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, email..."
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
                    <th className="py-4 px-6">DOCTOR</th>
                    <th className="py-4 px-6">Specialization</th>
                    <th className="py-4 px-6">EMAIL</th>
                    <th className="py-4 px-6">PHONE</th>
                    <th className="py-4 px-6">ROLE</th>
                    <th className="py-4 px-6">JOINED DATE</th>
                    <th className="py-4 px-6 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctorData.length > 0 ? (
                    doctorData.map((doctor: any) => (
                      <tr
                        key={doctor._id}
                        className="group hover:bg-slate-50/80 transition-colors duration-200"
                      >
                        <td className="py-4 px-6 font-semibold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#128C84] to-[#2DD4BF] text-white flex items-center justify-center font-bold text-xs tracking-wider shadow-2xs shrink-0 ring-2 ring-[#128C84]/20">
                              {getInitials(doctor.name)}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900">
                                {doctor.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                ID: {doctor._id?.slice(-6)}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{doctor.specialization}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{doctor.email}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-slate-600 font-medium">
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            <span>{doctor.phone || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84] border border-[#128C84]/20">
                            {doctor.role}
                          </span>
                        </td>

                        <td className="py-4 px-6 text-slate-500 font-medium">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>
                              {doctor.createdAt
                                ? new Date(doctor.createdAt).toLocaleDateString(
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

                        <td className="py-4 px-6 text-right">
                          <Link href={`/doctors/${doctor._id}`}>
                            <Button
                              variant="ghost"
                              className="relative h-8 px-3 rounded-full text-slate-600 hover:text-[#128C84] bg-slate-100/80 hover:bg-[#128C84]/10 border border-slate-200/60 hover:border-[#128C84]/30 font-semibold text-xs transition-all duration-200 shadow-2xs group-hover:border-[#128C84]/40"
                            >
                              <span className="mr-1">View</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 text-center text-slate-400 font-medium"
                      >
                        No doctors matching your search/filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {metaData?.total > 8 && (
        <Pagination
          currentPage={metaData?.page || currentPage}
          totalItem={metaData?.total}
          limit={8}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}
    </>
  );
}
