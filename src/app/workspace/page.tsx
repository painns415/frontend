"use client";

import React, { useState, useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { KPIS } from "@/data/kpis";
import { REFERRALS } from "@/data/referrals";
import { ArrowUp, ArrowDown, DollarSign, Users, Activity, Filter } from "lucide-react";

export default function Dashboard() {
    const [demandChange, setDemandChange] = useState(0);
    const [efficiencyChange, setEfficiencyChange] = useState(0);
    const [selectedPathway, setSelectedPathway] = useState("All");

    const pathways = ["All", "Urgent Care (P1)", "Routine (P2)", "Complex (P3)"];

    // --- Dynamic Data Calculation ---

    // 1. Filtered Referrals
    const filteredReferrals = useMemo(() => {
        if (selectedPathway === "All") return REFERRALS;
        return REFERRALS.filter(r => r.pathway === selectedPathway);
    }, [selectedPathway]);

    // 2. Aggregate Totals
    const totalVolume = useMemo(() => {
        return filteredReferrals.reduce((sum, r) => sum + r.volume, 0);
    }, [filteredReferrals]);

    // 3. Generate Chart Data
    // Group by Month and sum
    const chartData = useMemo(() => {
        const months = ["April", "May", "June"]; // Based on demo data
        return months.map(month => {
            const demand = filteredReferrals
                .filter(r => r.month === month)
                .reduce((sum, r) => sum + r.volume, 0) * 12; // Example: converting volume to hours (approx 12hr avg per patient across pathways?)

            // Mock capacity: 
            // If All: ~2000
            // If Single Pathway: Scale down capacity proportional to demand for demo visual
            let capacity = 2000;
            if (selectedPathway === "Urgent Care (P1)") capacity = 500;
            if (selectedPathway === "Routine (P2)") capacity = 1200;
            if (selectedPathway === "Complex (P3)") capacity = 300;

            return {
                name: month,
                demand: Math.round(demand),
                capacity: capacity
            };
        });
    }, [filteredReferrals, selectedPathway]);

    // 4. Calculate KPIs based on filter
    const stats = useMemo(() => {
        // Base numbers roughly matching the mock kpis.ts but dynamic
        // If All, use totalVolume directly.
        // If filtered, totalVolume is accurate to filter.

        const reqCapacity = Math.round(totalVolume * 15); // Avg 15 hrs per case
        const availCapacityMap: Record<string, number> = {
            "All": 26100,
            "Urgent Care (P1)": 8000,
            "Routine (P2)": 15000,
            "Complex (P3)": 3100
        };
        const availCapacity = availCapacityMap[selectedPathway] * 3; // x3 months roughly for demo scale

        const gap = availCapacity - reqCapacity;

        return {
            referrals: totalVolume,
            reqCapacity: reqCapacity,
            availCapacity: availCapacity,
            gap: gap,
            cost: totalVolume * 1164 // £1164 avg cost
        };
    }, [totalVolume, selectedPathway]);


    // Dynamic calculation for scenario
    const calculateImpact = (val: number) => {
        return Math.round(val * (1 + demandChange / 100));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Overview of capacity, demand, and financial performance.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className="px-3 py-1 text-sm bg-white border-slate-200">FY 2024/25</Badge>

                    <div className="relative">
                        <select
                            className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm rounded-full pl-3 pr-8 py-1 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer font-medium"
                            value={selectedPathway}
                            onChange={(e) => setSelectedPathway(e.target.value)}
                        >
                            {pathways.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <Filter className="absolute right-2.5 top-1.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
                        <Users className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.referrals.toLocaleString()}</div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                            <span className="text-green-600 flex items-center"><ArrowUp className="h-3 w-3 mr-1" />+5.2%</span>
                            <span className="text-slate-400">vs last period</span>
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Required Capacity</CardTitle>
                        <Activity className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.reqCapacity.toLocaleString()} hrs</div>
                        <p className="text-xs text-slate-500 mt-1">Based on current demand</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Capacity Gap</CardTitle>
                        <Activity className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${stats.gap < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                            {stats.gap > 0 ? '+' : ''}{stats.gap.toLocaleString()} hrs
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                            {stats.gap < 0 ? 'Critical Shortfall' : 'Surplus Available'}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Direct Cost</CardTitle>
                        <DollarSign className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">£{stats.cost.toLocaleString()}</div>
                        <p className="text-xs text-slate-500 mt-1">Estimated FY</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-7">
                {/* Main Chart */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Demand vs Capacity ({selectedPathway === 'All' ? 'All Pathways' : selectedPathway})</CardTitle>
                        <CardDescription>
                            Monthly projected demand against available capacity.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorCapacity" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <Tooltip />
                                    <Legend />
                                    <Area type="monotone" dataKey="demand" name="Demand (Hrs)" stroke="#2563eb" fillOpacity={1} fill="url(#colorDemand)" />
                                    <Area type="monotone" dataKey="capacity" name="Capacity (Hrs)" stroke="#10b981" fillOpacity={1} fill="url(#colorCapacity)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Scenario Modeller */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Scenario Modeller</CardTitle>
                        <CardDescription>
                            Adjust parameters to see impact on capacity and costs.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        Demand Growth
                                    </label>
                                    <span className="text-sm font-bold text-primary">{demandChange > 0 ? `+${demandChange}%` : `${demandChange}%`}</span>
                                </div>
                                <input
                                    type="range"
                                    min="-20"
                                    max="50"
                                    value={demandChange}
                                    onChange={(e) => setDemandChange(parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                                <p className="text-xs text-slate-500">
                                    Projected increase in referral volume (Applied globally).
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        TIM Efficiency Gain
                                    </label>
                                    <span className="text-sm font-bold text-green-600">{efficiencyChange > 0 ? `+${efficiencyChange}%` : `${efficiencyChange}%`}</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="20"
                                    value={efficiencyChange}
                                    onChange={(e) => setEfficiencyChange(parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                                />
                                <p className="text-xs text-slate-500">
                                    Reduction in average task duration via process improvements.
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <h4 className="text-sm font-semibold mb-4">Projected Impact on Selected Data</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Additional Hours Needed:</span>
                                        <span className="font-medium text-red-600">
                                            {Math.round(stats.reqCapacity * (demandChange / 100))} hrs
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Est. Cost Increase:</span>
                                        <span className="font-medium text-slate-900">
                                            £{Math.round(stats.cost * (demandChange / 100)).toLocaleString('en-GB')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
