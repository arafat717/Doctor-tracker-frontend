/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useGetAllOverviewQuery } from "@/redux/api/dashboard.api";
import {
  Users,
  Stethoscope,
  Activity,
  HeartPulse,
  TrendingUp,
  Building2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import { OverviewSkeleton } from "./OverviewSkeleton";

// Shadcn Chart Configurations
const barChartConfig = {
  patientCount: {
    label: "Patients Assigned",
    color: "#128C84",
  },
} satisfies ChartConfig;

const pieChartConfig = {
  count: {
    label: "Patients",
  },
  hypertension: {
    label: "Hypertension",
    color: "#128C84",
  },
  diabetes: {
    label: "Diabetes",
    color: "#2DD4BF",
  },
  other: {
    label: "Other",
    color: "#F59E0B",
  },
} satisfies ChartConfig;

const areaChartConfig = {
  Doctors: {
    label: "Doctors Registered",
    color: "#128C84",
  },
  Patients: {
    label: "Patients Registered",
    color: "#2DD4BF",
  },
} satisfies ChartConfig;

const PIE_COLORS = ["#128C84", "#2DD4BF", "#F59E0B", "#6366F1", "#EC4899"];

export default function OverviewPage() {
  const { data, isLoading, isError } = useGetAllOverviewQuery(undefined);
  const overviewData = data?.data;

  // Render Skeleton Loaders while loading
  if (isLoading) {
    return <OverviewSkeleton />;
  }

  if (isError || !overviewData) {
    return (
      <div className="flex h-[70vh] w-full items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-6 border-red-200 bg-red-50/50">
          <p className="text-sm font-medium text-red-600">
            Failed to load dashboard metrics. Please check your connection or
            try again.
          </p>
        </Card>
      </div>
    );
  }

  const {
    totals,
    patientsPerDoctor,
    patientsByCondition,
    dateBasedStatistics,
  } = overviewData;

  const registrationTrends =
    dateBasedStatistics?.doctorsByDate?.map((item: any) => {
      const patientMatch = dateBasedStatistics?.patientsByDate?.find(
        (p: any) => p.date === item.date,
      );
      return {
        date: item.date,
        Doctors: item.count,
        Patients: patientMatch ? patientMatch.count : 0,
      };
    }) || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280]">
            Real-time healthcare metrics, doctor workloads, and patient
            distribution.
          </p>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Total Doctors */}
        <Card className="border-[#E5E7EB] shadow-xs hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Doctors
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <Stethoscope className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {totals?.totalDoctors ?? 0}
            </div>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> Active Practitioners
            </p>
          </CardContent>
        </Card>

        {/* Total Patients */}
        <Card className="border-[#E5E7EB] shadow-xs hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Patients
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <Users className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {totals?.totalPatients ?? 0}
            </div>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <Activity className="w-3.5 h-3.5" /> Registered Records
            </p>
          </CardContent>
        </Card>

        {/* Active Medical Conditions */}
        <Card className="border-[#E5E7EB] shadow-xs hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Condition Categories
            </CardTitle>
            <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84]">
              <HeartPulse className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {patientsByCondition?.length ?? 0}
            </div>
            <p className="text-xs text-[#128C84] font-medium flex items-center gap-1 mt-1">
              <HeartPulse className="w-3.5 h-3.5" /> Categorized Conditions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patients Per Doctor Bar Chart */}
        <Card className="lg:col-span-2 border-[#E5E7EB]">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#111827]">
              Patients Assigned per Doctor
            </CardTitle>
            <CardDescription className="text-xs text-[#6B7280]">
              Workload allocation across active medical staff
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={barChartConfig}
              className="h-64 sm:h-72 w-full"
            >
              <BarChart
                data={patientsPerDoctor}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F1F5F9"
                />
                <XAxis
                  dataKey="doctorName"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="patientCount"
                  fill="var(--color-patientCount)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Patient Conditions Breakdown Pie Chart */}
        <Card className="border-[#E5E7EB] flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#111827]">
              Condition Distribution
            </CardTitle>
            <CardDescription className="text-xs text-[#6B7280]">
              Patient breakdown by diagnosed condition
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center">
            <ChartContainer config={pieChartConfig} className="h-52 w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={patientsByCondition}
                  dataKey="count"
                  nameKey="condition"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {patientsByCondition?.map((entry: any, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>

            {/* Custom Responsive Legend */}
            <div className="w-full space-y-2 mt-4 pt-2 border-t border-[#F1F5F9]">
              {patientsByCondition?.map((item: any, idx: number) => (
                <div
                  key={item.condition}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                      }}
                    />
                    <span className="text-[#374151] font-medium truncate max-w-[140px]">
                      {item.condition}
                    </span>
                  </div>
                  <span className="text-[#6B7280] font-semibold">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Registration Activity Area Chart */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#111827]">
            Registration Activity
          </CardTitle>
          <CardDescription className="text-xs text-[#6B7280]">
            Daily registration logs for doctors and patients
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={areaChartConfig}
            className="h-60 sm:h-64 w-full"
          >
            <AreaChart
              data={registrationTrends}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#128C84" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#128C84" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F1F5F9"
              />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                type="monotone"
                dataKey="Doctors"
                stroke="#128C84"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#docGrad)"
              />
              <Area
                type="monotone"
                dataKey="Patients"
                stroke="#2DD4BF"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#patGrad)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Doctors Directory Table (Fully Responsive Card Layout for Mobile) */}
      <Card className="border-[#E5E7EB] overflow-hidden">
        <CardHeader className="border-b border-[#F1F5F9]">
          <CardTitle className="text-base font-semibold text-[#111827]">
            Doctors Directory
          </CardTitle>
          <CardDescription className="text-xs text-[#6B7280]">
            Overview of active medical personnel and facility affiliations
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop & Tablet View Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] text-[#6B7280] font-medium border-b border-[#E5E7EB]">
                <tr>
                  <th className="py-3 px-5">Doctor Name</th>
                  <th className="py-3 px-5">Specialization</th>
                  <th className="py-3 px-5">Hospital / Facility</th>
                  <th className="py-3 px-5 text-right">Assigned Patients</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {patientsPerDoctor?.map((doc: any) => (
                  <tr
                    key={doc.doctorId}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-[#111827]">
                      {doc.doctorName}
                    </td>
                    <td className="py-3.5 px-5 text-[#374151]">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#128C84]/10 text-[#128C84]">
                        {doc.specialization}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-[#6B7280]">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="truncate max-w-xs">
                          {doc.hospital}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-right font-bold text-[#111827]">
                      {doc.patientCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="block sm:hidden divide-y divide-[#F1F5F9]">
            {patientsPerDoctor?.map((doc: any) => (
              <div key={doc.doctorId} className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#111827] text-sm">
                    {doc.doctorName}
                  </span>
                  <span className="text-xs font-bold text-[#128C84] bg-[#128C84]/10 px-2 py-0.5 rounded-full">
                    {doc.patientCount} Patients
                  </span>
                </div>
                <div className="text-xs text-[#128C84] font-medium">
                  {doc.specialization}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{doc.hospital}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

