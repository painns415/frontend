export interface Referral {
    id: string;
    fy: string;
    month: string;
    pathway: string;
    volume: number;
}

export const REFERRALS: Referral[] = [
    { id: "1", fy: "2024/25", month: "April", pathway: "Urgent Care (P1)", volume: 145 },
    { id: "2", fy: "2024/25", month: "April", pathway: "Routine (P2)", volume: 320 },
    { id: "3", fy: "2024/25", month: "April", pathway: "Complex (P3)", volume: 85 },
    { id: "4", fy: "2024/25", month: "May", pathway: "Urgent Care (P1)", volume: 150 },
    { id: "5", fy: "2024/25", month: "May", pathway: "Routine (P2)", volume: 335 },
    { id: "6", fy: "2024/25", month: "May", pathway: "Complex (P3)", volume: 90 },
    { id: "7", fy: "2024/25", month: "June", pathway: "Urgent Care (P1)", volume: 160 },
    { id: "8", fy: "2024/25", month: "June", pathway: "Routine (P2)", volume: 340 },
    { id: "9", fy: "2024/25", month: "June", pathway: "Complex (P3)", volume: 95 },
    // ... more mock data would go here
];
