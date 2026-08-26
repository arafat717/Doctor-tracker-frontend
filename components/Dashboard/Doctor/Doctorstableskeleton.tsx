"use client";

import React from "react";

function Bar({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-slate-200/80 ${className}`} />
  );
}

export default function DoctorsTableSkeleton() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-screen">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Bar className="h-7 w-48 rounded-lg" />
            <Bar className="h-5 w-24 rounded-full" />
          </div>
          <Bar className="h-4 w-72" />
        </div>
      </div>

      {/* Main Table Skeleton Container */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Table Header & Search Bar Skeleton */}
        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <Bar className="h-4 w-40" />
            <Bar className="h-3 w-28" />
          </div>
          <div className="flex items-center gap-3">
            <Bar className="h-9 w-full sm:w-64 rounded-xl" />
            <Bar className="h-9 w-32 rounded-xl" />
          </div>
        </div>

        {/* Mobile View Skeleton */}
        <div className="md:hidden divide-y divide-slate-100">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Bar className="h-9 w-9 rounded-full shrink-0" />
                <div className="space-y-1.5 w-full">
                  <Bar className="h-3.5 w-32" />
                  <Bar className="h-2.5 w-20" />
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <Bar className="h-3 w-36" />
                <Bar className="h-6 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View Skeleton */}
        <div className="hidden md:block p-6 space-y-5">
          {/* Table Header Columns */}
          <div className="flex items-center gap-6 pb-2 border-b border-slate-100 text-xs font-semibold">
            <Bar className="h-3 w-20" />
            <Bar className="h-3 w-32" />
            <Bar className="h-3 w-24" />
            <Bar className="h-3 w-16" />
            <Bar className="h-3 w-24" />
            <Bar className="h-3 w-12 ml-auto" />
          </div>

          {/* Table Rows Skeleton */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-6 py-1">
              {/* Doctor Avatar + Name/ID */}
              <div className="flex items-center gap-3 w-48 shrink-0">
                <Bar className="h-9 w-9 rounded-full shrink-0" />
                <div className="space-y-1.5 w-full">
                  <Bar className="h-3.5 w-28" />
                  <Bar className="h-2.5 w-16" />
                </div>
              </div>

              {/* Email */}
              <Bar className="h-3.5 w-40" />

              {/* Phone */}
              <Bar className="h-3.5 w-28" />

              {/* Role Badge */}
              <Bar className="h-6 w-20 rounded-full" />

              {/* Date */}
              <Bar className="h-3.5 w-24" />

              {/* View Action Pill Button */}
              <Bar className="h-8 w-16 rounded-full ml-auto shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
