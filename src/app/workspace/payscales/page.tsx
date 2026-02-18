"use client";
import React from "react";
import { PAYSCALES } from "@/data/payscales";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Plus, Download, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

export default function PayscalesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Payscales (Agenda for Change)</h1>
                    <p className="text-slate-500">Manage salary bands and hourly rates.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Export
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Update Rates
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>FY 2024/25 Rates</CardTitle>
                    <CardDescription>Standardized cost inputs for capacity modeling.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border max-w-3xl">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Band</TableHead>
                                    <TableHead className="text-right">Annual Salary (£)</TableHead>
                                    <TableHead className="text-right">Hourly Rate (£)</TableHead>
                                    <TableHead className="text-right">Last Updated</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {PAYSCALES.map((payscale) => (
                                    <TableRow key={payscale.band}>
                                        <TableCell className="font-bold">{payscale.band}</TableCell>
                                        <TableCell className="text-right">£{payscale.annualSalary.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">£{payscale.hourlyRate.toFixed(2)}</TableCell>
                                        <TableCell className="text-right text-slate-500 text-xs">01 Apr 2024</TableCell>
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
