"use client";
import React, { useState } from "react";
import { REFERRALS, Referral } from "@/data/referrals";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Plus, Download, FileSpreadsheet, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

export default function ReferralsPage() {
    const [data, setData] = useState<Referral[]>(REFERRALS);
    const [editingReferral, setEditingReferral] = useState<Referral | null>(null);
    const [tempVolume, setTempVolume] = useState<string>("");

    const handleEditClick = (referral: Referral) => {
        setEditingReferral(referral);
        setTempVolume(referral.volume.toString());
    };

    const handleSave = () => {
        if (!editingReferral) return;

        const newVolume = parseInt(tempVolume) || 0;
        const updatedData = data.map(item =>
            item.id === editingReferral.id ? { ...item, volume: newVolume } : item
        );

        setData(updatedData);
        setEditingReferral(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Referrals</h1>
                    <p className="text-slate-500">Manage referral volume data inputs.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                    <Button variant="outline">
                        <FileSpreadsheet className="mr-2 h-4 w-4" /> Bulk Upload
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add Record
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Referral Data</CardTitle>
                            <CardDescription>Monthly breakdown by pathway.</CardDescription>
                        </div>
                        <div className="relative w-64">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
                            <input
                                placeholder="Search pathways..."
                                className="pl-8 h-9 w-full rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>FY</TableHead>
                                    <TableHead>Month</TableHead>
                                    <TableHead>Pathway</TableHead>
                                    <TableHead className="text-right">Volume</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.map((ref) => (
                                    <TableRow key={ref.id}>
                                        <TableCell>{ref.fy}</TableCell>
                                        <TableCell>{ref.month}</TableCell>
                                        <TableCell className="font-medium">{ref.pathway}</TableCell>
                                        <TableCell className="text-right">{ref.volume}</TableCell>
                                        <TableCell className="text-right">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 text-blue-600 hover:text-blue-800"
                                                onClick={() => handleEditClick(ref)}
                                            >
                                                Edit
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Modal
                isOpen={!!editingReferral}
                onClose={() => setEditingReferral(null)}
                title="Edit Referral Volume"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setEditingReferral(null)}>Cancel</Button>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </>
                }
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-slate-500">Pathway</label>
                            <p className="font-medium">{editingReferral?.pathway}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-500">Month</label>
                            <p className="font-medium">{editingReferral?.month} {editingReferral?.fy}</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Volume</label>
                        <input
                            type="number"
                            value={tempVolume}
                            onChange={(e) => setTempVolume(e.target.value)}
                            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                            autoFocus
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
