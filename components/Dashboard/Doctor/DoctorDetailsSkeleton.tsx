/* eslint-disable @typescript-eslint/no-explicit-any */
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function DoctorDetailsSkeleton() {
  return (
    <div className="p-2 sm:p-2 lg:p-2 lg:pt-4 space-y-6 max-w-[1600px] mx-auto bg-slate-50/50 min-h-full">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-56 rounded-lg bg-slate-200" />
            <Skeleton className="h-5 w-28 rounded-full bg-slate-200" />
          </div>
          <Skeleton className="h-4 w-80 rounded-md bg-slate-200" />
        </div>
      </div>

      {/* Table Card Skeleton */}
      <Card className="border-slate-200/80 shadow-xs bg-white overflow-hidden rounded-2xl">
        <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-36 rounded-md bg-slate-200" />
              <Skeleton className="h-3.5 w-48 rounded-md bg-slate-200" />
            </div>

            {/* Toolbar Skeleton */}
            <div className="flex flex-wrap items-center gap-3">
              <Skeleton className="h-9 w-full sm:w-64 rounded-xl bg-slate-200" />
              <Skeleton className="h-9 w-32 rounded-xl bg-slate-200" />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80 border-b border-slate-200/80">
                <tr>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-20 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-12 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-24 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-16 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-16 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-20 bg-slate-200" />
                  </th>
                  <th className="py-4 px-6">
                    <Skeleton className="h-3.5 w-24 bg-slate-200" />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {Array.from({ length: 6 }).map((_, index) => (
                  <tr key={index}>
                    {/* Patient Name & Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Skeleton className="w-9 h-9 rounded-full bg-slate-200 shrink-0" />
                        <div className="space-y-1.5">
                          <Skeleton className="h-4 w-28 bg-slate-200" />
                          <Skeleton className="h-3 w-16 bg-slate-200" />
                        </div>
                      </div>
                    </td>
                    {/* Age */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-4 w-12 bg-slate-200" />
                    </td>
                    {/* Condition */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-5 w-20 rounded-md bg-slate-200" />
                    </td>
                    {/* Email */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-4 w-36 bg-slate-200" />
                    </td>
                    {/* Phone */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-4 w-28 bg-slate-200" />
                    </td>
                    {/* Address */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-4 w-32 bg-slate-200" />
                    </td>
                    {/* Added Date */}
                    <td className="py-4 px-6">
                      <Skeleton className="h-4 w-24 bg-slate-200" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
