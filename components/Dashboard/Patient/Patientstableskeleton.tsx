"use client";

import React from "react";

function Bar({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-[#E5E7EB] ${className}`} />
  );
}

export default function PatientsTableSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-[#F1F5F9]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <Bar className="h-10 w-10 rounded-full shrink-0" />
              <div className="space-y-2 w-full">
                <Bar className="h-3.5 w-32" />
                <Bar className="h-3 w-24" />
              </div>
            </div>
            <Bar className="h-3 w-40" />
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block p-5 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Bar className="h-9 w-9 rounded-full shrink-0" />
            <Bar className="h-3.5 w-28" />
            <Bar className="h-6 w-24 rounded-full" />
            <Bar className="h-3.5 w-36" />
            <Bar className="h-3.5 w-24" />
            <Bar className="h-3.5 w-8 ml-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}
