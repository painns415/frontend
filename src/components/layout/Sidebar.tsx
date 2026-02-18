"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
    LayoutDashboard,
    Users,
    Briefcase,
    Layers,
    FileText,
    Activity,
    Euro,
    Settings,
    Database,
    BarChart3,
    Network
} from "lucide-react";

export function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    if (!user) return null;

    const role = user.role;

    const menus = {
        "Super Admin": [
            { name: "Dashboard", href: "/workspace", icon: LayoutDashboard },
            { name: "Clients", href: "/workspace/clients", icon: Briefcase },
            { name: "Users", href: "/workspace/users", icon: Users },
            { name: "Plans & Billing", href: "/workspace/billing", icon: Euro },
            { name: "Master Data", href: "/workspace/master-data", icon: Database },
            { name: "Payscales", href: "/workspace/payscales", icon: Activity },
            { name: "Pathways", href: "/workspace/pathways", icon: Network },
            { name: "TIM Categories", href: "/workspace/tim", icon: Layers },
            { name: "Thresholds", href: "/workspace/thresholds", icon: Settings },
        ],
        "Admin": [
            { name: "Dashboard", href: "/workspace", icon: LayoutDashboard },
            { name: "Referrals", href: "/workspace/referrals", icon: FileText },
            { name: "Staffing / Capacity", href: "/workspace/capacity", icon: Users },
            { name: "Time in Motion (TIM)", href: "/workspace/tim", icon: Activity },
            { name: "Payscales", href: "/workspace/payscales", icon: Euro },
            { name: "Scenarios", href: "/workspace/scenarios", icon: Layers },
            { name: "Exports", href: "/workspace/exports", icon: BarChart3 },
        ],
        "Viewer": [
            { name: "Dashboard", href: "/workspace", icon: LayoutDashboard },
        ]
    };

    const currentMenu = menus[role] || menus["Viewer"];

    return (
        <div className="h-screen w-64 bg-slate-50 border-r border-slate-200 flex flex-col fixed left-0 top-0">
            <div className="p-6">
                <div className="flex items-center gap-2 font-semibold text-lg text-slate-900">
                    <Activity className="h-6 w-6 text-primary" />
                    <span>CapPlan AI</span>
                </div>
            </div>

            <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {role} Workspace
                </div>
                {currentMenu.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-white text-primary shadow-sm ring-1 ring-slate-200"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                            )}
                        >
                            <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-slate-400")} />
                            {item.name}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
