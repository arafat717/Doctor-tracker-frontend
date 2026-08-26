/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useGetAllOverviewQuery } from "@/redux/api/dashboard.api";
import {
  Users,
  Stethoscope,
  Activity,
  UserCheck,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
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
  ResponsiveContainer,
} from "recharts";
import { OverviewSkeleton } from "./OverviewSkeleton";

// Chart Configuration Palette
const chartConfig = {
  count: {
    label: "Appointments",
    color: "#128C84",
  },
  patientCount: {
    label: "Patients Assigned",
    color: "#128C84",
  },
} satisfies ChartConfig;

const PIE_COLORS = [
  "#128C84",
  "#2DD4BF",
  "#F59E0B",
  "#6366F1",
  "#EC4899",
  "#3B82F6",
  "#10B981",
  "#8B5CF6",
];

export default function OverviewPage() {
  const [range, setRange] = useState("30");

  const queryParams = [{ name: "range", value: range }];
  const { data, isLoading, isError } = useGetAllOverviewQuery(queryParams);

  const overviewData = data?.data || data;

  if (isLoading) {
    return <OverviewSkeleton />;
  }

  if (isError || !overviewData) {
    return (
      <div className="flex h-[70vh] w-full items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-6 border-red-200 bg-red-50/50 backdrop-blur-sm">
          <p className="text-sm font-medium text-red-600">
            Failed to load dashboard metrics. Please check your connection or
            try again.
          </p>
        </Card>
      </div>
    );
  }

  const {
    summary,
    patientsByDate = [],
    patientsPerDoctor = [],
    patientsByCondition = [],
    upcomingPatients = [],
  } = overviewData;

  return (
    <div className="sm:p-6 lg:p-2 space-y-8 max-w-[1600px] mx-auto bg-slate-50/50 min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Analytics Dashboard
            </h1>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84] px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" /> Live Updates
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Monitor patient activity, doctor workloads, and real-time medical
            distribution.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-xl border border-slate-200/60">
          <Calendar className="w-4 h-4 text-slate-500 ml-2" />
          <span className="text-xs font-semibold text-slate-600">Period:</span>
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-[120px] h-8 text-xs border-slate-200 bg-white shadow-2xs font-medium focus:ring-[#128C84]">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            title: "Total Doctors",
            value: summary?.totalDoctors ?? 0,
            subtitle: "Active Doctor profiles",
            icon: Stethoscope,
          },
          {
            title: "Total Patients",
            value: summary?.totalPatients ?? 0,
            subtitle: "All Patient records",
            icon: Users,
          },
          {
            title: "Patients in Period",
            value: summary?.patientsInPeriod ?? 0,
            subtitle: `Appointments in last ${range} days`,
            icon: Activity,
          },
          {
            title: "Average per Doctor",
            value: summary?.averagePerDoctor ?? 0,
            subtitle: "Patients divided by Doctors",
            icon: UserCheck,
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={idx}
              className="border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 bg-white relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#128C84] to-[#2DD4BF] opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {kpi.title}
                </CardTitle>
                <div className="bg-[#128C84]/10 p-2.5 rounded-xl text-[#128C84] group-hover:bg-[#128C84] group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {kpi.value}
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  {kpi.subtitle}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Curved Area Chart for Patients by Date */}
        <Card className="border-slate-200/80 shadow-xs bg-white">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900">
              Patients by Date
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Appointment timeline and load progression.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={patientsByDate}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="areaGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#128C84"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="95%"
                        stopColor="#128C84"
                        stopOpacity={0.0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#F1F5F9"
                  />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    tickFormatter={(val) => val?.slice(5)}
                    stroke="#94A3B8"
                    fontSize={11}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    stroke="#94A3B8"
                    fontSize={11}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#128C84"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#areaGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Bar Chart with Gradient Fills for Patients per Doctor */}
        <Card className="border-slate-200/80 shadow-xs bg-white">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900">
              Patients per Doctor
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Distribution of patient workload among active staff.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={patientsPerDoctor}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="barGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#2DD4BF" />
                      <stop offset="100%" stopColor="#128C84" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#F1F5F9"
                  />
                  <XAxis
                    dataKey="doctorName"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    stroke="#94A3B8"
                    fontSize={11}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    stroke="#94A3B8"
                    fontSize={11}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="patientCount"
                    fill="url(#barGradient)"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={38}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Donut Chart & Upcoming Patients Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut Chart with Centered Total Indicator */}
        <Card className="border-slate-200/80 shadow-xs bg-white flex flex-col">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900">
              Patients by Condition
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Categorized diagnosis breakdown.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <div className="relative h-56 w-full flex items-center justify-center">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Pie
                    data={patientsByCondition}
                    dataKey="count"
                    nameKey="condition"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={4}
                    cornerRadius={4}
                  >
                    {patientsByCondition.map((_: any, index: number) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                        stroke="none"
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-2xl font-extrabold text-slate-900">
                  {patientsByCondition.reduce(
                    (acc: number, curr: any) => acc + (curr.count || 0),
                    0,
                  )}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                  Cases
                </span>
              </div>
            </div>

            {/* Legend Grid */}
            <div className="space-y-2 pt-4 border-t border-slate-100">
              {patientsByCondition.map((item: any, idx: number) => (
                <div
                  key={item.condition || idx}
                  className="flex items-center justify-between text-xs p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                      }}
                    />
                    <span className="text-slate-700 font-medium truncate max-w-[130px]">
                      {item.condition}
                    </span>
                  </div>
                  <span className="text-slate-900 font-bold bg-slate-100 px-2 py-0.5 rounded-md">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Upcoming Patients Table */}
        <Card className="lg:col-span-2 border-slate-200/80 shadow-xs bg-white flex flex-col justify-between overflow-hidden">
          <CardHeader className="border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">
                Recent Patients
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Next scheduled appointments in queue.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-200/80">
                  <tr>
                    <th className="py-3.5 px-5">PATIENT</th>
                    <th className="py-3.5 px-5">CONDITION</th>
                    <th className="py-3.5 px-5">APPOINTMENT</th>
                    <th className="py-3.5 px-5">DOCTOR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {upcomingPatients.length > 0 ? (
                    upcomingPatients.map((item: any, idx: number) => (
                      <tr
                        key={item.patientId || idx}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-semibold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#128C84] to-[#2DD4BF] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                              {item.patientName?.charAt(0) || "P"}
                            </div>
                            <span>{item.patientName || "N/A"}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#128C84]/10 text-[#128C84]">
                            {item.condition || "N/A"}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 font-medium">
                          {item.appointmentDate
                            ? new Date(item.appointmentDate).toLocaleString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  hour: "numeric",
                                  minute: "2-digit",
                                  timeZone: "UTC",
                                },
                              ) + " UTC"
                            : "Scheduled"}
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 font-semibold">
                          {item.doctorName || "N/A"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-8 text-center text-slate-400"
                      >
                        No upcoming appointments scheduled.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
