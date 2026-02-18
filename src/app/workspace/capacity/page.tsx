"use client";
import React from "react";
import { STAFFING } from "@/data/staffing";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Plus, Download, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function CapacityPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Staffing & Capacity</h1>
                    <p className="text-slate-500">Manage workforce capacity and contracted hours.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filter
                    </Button>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Export
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add Staff Role
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Current Workforce Capacity</CardTitle>
                    <CardDescription>Contracted hours and availability assumptions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Band</TableHead>
                                    <TableHead className="text-right">WTE</TableHead>
                                    <TableHead className="text-right">Contract Hrs</TableHead>
                                    <TableHead className="text-right">Productivity</TableHead>
                                    <TableHead className="text-right">Net Available Hrs</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {STAFFING.map((staff) => {
                                    const netHours = Math.round((staff.contractHours - staff.leaveHours - staff.sicknessHours) * (staff.productivity / 100));
                                    return (
                                        <TableRow key={staff.id}>
                                            <TableCell className="font-medium">{staff.role}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="font-normal">{staff.band}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right">{staff.wte.toFixed(1)}</TableCell>
                                            <TableCell className="text-right">{staff.contractHours}</TableCell>
                                            <TableCell className="text-right">{staff.productivity}%</TableCell>
                                            <TableCell className="text-right font-bold text-slate-700">
                                                {netHours}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm" className="h-8 text-blue-600">Edit</Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
