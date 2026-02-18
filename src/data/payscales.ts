export interface Payscale {
    band: string;
    annualSalary: number;
    hourlyRate: number; // Derived or explicit
}

export const PAYSCALES: Payscale[] = [
    { band: "Band 2", annualSalary: 22383, hourlyRate: 11.45 },
    { band: "Band 3", annualSalary: 24336, hourlyRate: 12.45 },
    { band: "Band 4", annualSalary: 26530, hourlyRate: 13.57 },
    { band: "Band 5", annualSalary: 30639, hourlyRate: 15.67 },
    { band: "Band 6", annualSalary: 37338, hourlyRate: 19.10 },
    { band: "Band 7", annualSalary: 46148, hourlyRate: 23.60 },
    { band: "Band 8a", annualSalary: 53776, hourlyRate: 27.50 },
    { band: "Band 8b", annualSalary: 65922, hourlyRate: 33.72 },
];
