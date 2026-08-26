"use client";

import React from "react";

function Bar({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-slate-200 ${className}`} />
  );
}

export default function PatientsTableSkeleton() {
  return (
    <div className="p-2 sm:p-2 lg:p-2 lg:pt-4 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-full">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Bar className="h-8 w-56 rounded-lg" />
            <Bar className="h-5 w-24 rounded-full" />
          </div>
          <Bar className="h-4 w-80 max-w-full rounded-md" />
        </div>
      </div>

      {/* Main Table Card Skeleton */}
      <div className="border border-slate-200/80 shadow-xs bg-white overflow-hidden rounded-2xl">
        {/* Card Header Toolbar Skeleton */}
        <div className="border-b border-slate-100 bg-white px-6 py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5">
              <Bar className="h-5 w-40 rounded-md" />
              <Bar className="h-3.5 w-48 rounded-md" />
            </div>

            {/* Search & Date Filter Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <Bar className="h-9 w-full sm:w-64 rounded-xl" />
              <Bar className="h-9 w-36 rounded-xl" />
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              {/* Table Header */}
              <thead className="bg-slate-50/80 border-b border-slate-200/80">
                <tr>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-16" />
                  </th>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-20" />
                  </th>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-12" />
                  </th>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-14" />
                  </th>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-16" />
                  </th>
                  <th className="py-4 px-6">
                    <Bar className="h-3 w-24" />
                  </th>
                  <th className="py-4 px-6 text-right">
                    <Bar className="h-3 w-12 ml-auto" />
                  </th>
                </tr>
              </thead>

              {/* Table Body Rows (8 rows matching PAGE_LIMIT) */}
              <tbody className="divide-y divide-slate-100">
                {Array.from({ length: 8 }).map((_, index) => (
                  <tr key={index}>
                    {/* Patient Name & Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Bar className="w-9 h-9 rounded-full shrink-0" />
                        <div className="space-y-1.5">
                          <Bar className="h-4 w-28 rounded-md" />
                          <Bar className="h-2.5 w-16 rounded-md" />
                        </div>
                      </div>
                    </td>

                    {/* Condition */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Bar className="w-3.5 h-3.5 rounded-full shrink-0" />
                        <Bar className="h-3.5 w-24 rounded-md" />
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Bar className="w-3.5 h-3.5 rounded-full shrink-0" />
                        <Bar className="h-3.5 w-32 rounded-md" />
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Bar className="w-3.5 h-3.5 rounded-full shrink-0" />
                        <Bar className="h-3.5 w-24 rounded-md" />
                      </div>
                    </td>

                    {/* Address */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Bar className="w-3.5 h-3.5 rounded-full shrink-0" />
                        <Bar className="h-3.5 w-28 rounded-md" />
                      </div>
                    </td>

                    {/* Joined Date */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Bar className="w-3.5 h-3.5 rounded-full shrink-0" />
                        <Bar className="h-3.5 w-20 rounded-md" />
                      </div>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Bar className="h-8 w-8 rounded-lg shrink-0" />
                        <Bar className="h-8 w-8 rounded-lg shrink-0" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
