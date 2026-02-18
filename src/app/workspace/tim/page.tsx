"use client";
import React from "react";
import { TIM_DATA } from "@/data/tim";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Plus, Download, Filter, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function TimPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Time in Motion (TIM)</h1>
                    <p className="text-slate-500">Define activity standards and task durations.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filter
                    </Button>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Export
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add Activity
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Activity Standards</CardTitle>
                    <CardDescription>Breakdown of tasks per pathway step.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Pathway</TableHead>
                                    <TableHead>Step Name</TableHead>
                                    <TableHead>Task Type</TableHead>
                                    <TableHead>Staff Role</TableHead>
                                    <TableHead className="text-right">Freq</TableHead>
                                    <TableHead className="text-right">Duration (mins)</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {TIM_DATA.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium text-slate-700">{item.pathway}</TableCell>
                                        <TableCell>{item.stepName}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={
                                                item.taskType === 'DPC' ? "bg-blue-50 text-blue-700 border-blue-200" :
                                                    item.taskType === 'IPC' ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                                                        "bg-slate-50 text-slate-600"
                                            }>
                                                {item.taskType}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{item.staffRole}</TableCell>
                                        <TableCell className="text-right">{item.frequency}</TableCell>
                                        <TableCell className="text-right font-medium">
                                            <div className="flex items-center justify-end gap-1">
                                                <Clock className="h-3 w-3 text-slate-400" />
                                                {item.duration}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" className="h-8 text-blue-600">Edit</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
