export const KPIS = {
    summary: [
        {
            id: "total-referrals",
            label: "Total Referrals",
            value: "1,245",
            subText: "Annual Projection",
            trend: "+5.2%",
            trendDirection: "up",
            color: "blue"
        },
        {
            id: "req-capacity",
            label: "Required Capacity",
            value: "28,450 hrs",
            subText: "15.8 WTE",
            color: "indigo"
        },
        {
            id: "avail-capacity",
            label: "Available Capacity",
            value: "26,100 hrs",
            subText: "14.5 WTE",
            color: "emerald"
        },
        {
            id: "gap",
            label: "Capacity Gap",
            value: "-2,350 hrs",
            subText: "-1.3 WTE",
            trend: "Critical",
            trendDirection: "down",
            color: "rose"
        },
        {
            id: "cost",
            label: "Total Direct Cost",
            value: "£1,450,000",
            subText: "Estimated FY",
            color: "slate"
        },
        {
            id: "avg-cost",
            label: "Avg Cost / Patient",
            value: "£1,164",
            subText: "Per Referral",
            color: "slate"
        }
    ],
    charts: {
        demandVsCapacity: [
            { name: "Apr", demand: 2100, capacity: 2000 },
            { name: "May", demand: 2200, capacity: 2000 },
            { name: "Jun", demand: 2400, capacity: 2050 },
            { name: "Jul", demand: 2350, capacity: 2050 },
            { name: "Aug", demand: 2500, capacity: 2100 },
            { name: "Sep", demand: 2600, capacity: 2100 },
            { name: "Oct", demand: 2800, capacity: 2100 },
            { name: "Nov", demand: 2900, capacity: 2150 },
            { name: "Dec", demand: 2700, capacity: 2150 },
            { name: "Jan", demand: 2600, capacity: 2150 },
            { name: "Feb", demand: 2500, capacity: 2150 },
            { name: "Mar", demand: 2400, capacity: 2150 },
        ]
    }
};
