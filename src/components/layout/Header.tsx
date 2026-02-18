"use client";

import { useAuth, Role } from "@/context/AuthContext";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Bell, Search } from "lucide-react";

export function Header() {
    const { user, switchRole } = useAuth();

    if (!user) return null;

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 w-full">
            <div className="flex items-center gap-4 w-full max-w-md">
                <div className="relative w-full">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full h-9 pl-9 pr-4 rounded-md border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium">View as:</span>
                    <select
                        className="text-sm border-none bg-slate-50 rounded-md px-2 py-1 font-medium text-slate-700 cursor-pointer focus:ring-0"
                        value={user.role}
                        onChange={(e) => switchRole(e.target.value as Role)}
                    >
                        <option value="Super Admin">Super Admin</option>
                        <option value="Admin">Admin</option>
                        <option value="Viewer">Viewer</option>
                    </select>
                </div>

                <div className="h-6 w-px bg-slate-200 mx-1" />

                <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 border-indigo-100">
                    Trial • 14 Days Left
                </Badge>

                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5 text-slate-500" />
                    <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white" />
                </Button>
            </div>
        </header>
    );
}
