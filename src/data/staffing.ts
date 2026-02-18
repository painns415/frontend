export interface Staffing {
    id: string;
    role: string;
    band: string;
    wte: number;
    contractHours: number;
    leaveHours: number;
    sicknessHours: number;
    productivity: number; // percentage (0-100)
}

export const STAFFING: Staffing[] = [
    {
        id: "1",
        role: "Senior Nurse Practitioner",
        band: "Band 7",
        wte: 2.0,
        contractHours: 1950,
        leaveHours: 250,
        sicknessHours: 50,
        productivity: 85
    },
    {
        id: "2",
        role: "Staff Nurse",
        band: "Band 5",
        wte: 5.5,
        contractHours: 1950,
        leaveHours: 250,
        sicknessHours: 75,
        productivity: 90
    },
    {
        id: "3",
        role: "Healthcare Assistant",
        band: "Band 3",
        wte: 3.0,
        contractHours: 1950,
        leaveHours: 250,
        sicknessHours: 100,
        productivity: 92
    },
    {
        id: "4",
        role: "Clinical Lead",
        band: "Band 8a",
        wte: 1.0,
        contractHours: 1950,
        leaveHours: 250,
        sicknessHours: 30,
        productivity: 60
    },
];
