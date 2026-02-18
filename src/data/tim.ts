export interface TimActivity {
    id: string;
    pathway: string;
    stepName: string;
    taskType: "DPC" | "IPC" | "Admin"; // Direct Patient Care, Indirect, Admin
    staffRole: string; // Should match a role or band
    frequency: number; // e.g. 1 per referral
    duration: number; // minutes
}

export const TIM_DATA: TimActivity[] = [
    { id: "1", pathway: "Urgent Care (P1)", stepName: "Initial Triage", taskType: "DPC", staffRole: "Band 7", frequency: 1, duration: 15 },
    { id: "2", pathway: "Urgent Care (P1)", stepName: "Assessment", taskType: "DPC", staffRole: "Band 6", frequency: 1, duration: 45 },
    { id: "3", pathway: "Urgent Care (P1)", stepName: "Care Planning", taskType: "IPC", staffRole: "Band 6", frequency: 1, duration: 30 },
    { id: "4", pathway: "Urgent Care (P1)", stepName: "Admin/Referral Processing", taskType: "Admin", staffRole: "Band 3", frequency: 1, duration: 20 },

    { id: "5", pathway: "Routine (P2)", stepName: "Initial Triage", taskType: "DPC", staffRole: "Band 6", frequency: 1, duration: 10 },
    { id: "6", pathway: "Routine (P2)", stepName: "Assessment", taskType: "DPC", staffRole: "Band 5", frequency: 1, duration: 60 },
    { id: "7", pathway: "Routine (P2)", stepName: "Follow up", taskType: "DPC", staffRole: "Band 5", frequency: 2, duration: 30 },
];
