"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalItem: number;
  limit: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItem,
  limit,
  onPageChange,
}) => {
  const totalPage = Math.ceil(totalItem / limit) || 1;
  const startItem = totalItem === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalItem);

  // Generate visible page numbers
  const pageNumbers = Array.from({ length: totalPage }, (_, i) => i + 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-4 border-t border-slate-100">
      {/* Item Counter Summary */}
      <div className="text-xs text-slate-500 font-medium">
        Showing{" "}
        <span className="font-semibold text-slate-900">{startItem}</span> to{" "}
        <span className="font-semibold text-slate-900">{endItem}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalItem}</span>{" "}
        results
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center gap-1.5">
        {/* Previous Button */}
        <button
          className="inline-flex items-center gap-1 px-3 h-8 text-xs font-semibold rounded-lg transition-all duration-200 border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:text-[#128C84] hover:border-[#128C84]/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-slate-600 disabled:hover:border-slate-200 shadow-2xs"
          disabled={currentPage === 1 || totalItem === 0}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>

        {/* Page Numbers */}
        <div className="flex items-center gap-1 mx-1">
          {pageNumbers.map((num) => {
            const isActive = currentPage === num;
            return (
              <button
                key={num}
                onClick={() => onPageChange(num)}
                className={`h-8 min-w-[32px] px-2.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-[#128C84] text-white shadow-2xs shadow-[#128C84]/20"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          className="inline-flex items-center gap-1 px-3 h-8 text-xs font-semibold rounded-lg transition-all duration-200 border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:text-[#128C84] hover:border-[#128C84]/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-slate-600 disabled:hover:border-slate-200 shadow-2xs"
          disabled={currentPage === totalPage || totalItem === 0}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
