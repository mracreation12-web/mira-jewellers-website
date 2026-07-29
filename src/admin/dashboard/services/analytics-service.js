/**
 * MIRA JEWELLERS — ANALYTICS SERVICE
 * Sprint 6.5 — Charts Data Provider
 */

class AnalyticsService {
    static getRevenueData(timeframe) {
        const data = {
            weekly: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                values: [12000, 15000, 18000, 14000, 22000, 28000, 31000]
            },
            monthly: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                values: [62000, 78000, 89000, 95000]
            },
            yearly: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                values: [240000, 310000, 280000, 360000]
            }
        };
        return data[timeframe] || data.weekly;
    }

    static getPerformanceMetrics() {
        return {
            traffic: [30, 42, 38, 50, 48, 62, 58],
            conversions: [2.1, 2.5, 2.4, 2.8, 2.7, 3.12, 3.0],
            products: [
                { name: 'Solitaire Diamond Ring', sales: 48, revenue: '$283,200' },
                { name: 'Emerald Drop Earrings', sales: 32, revenue: '$134,400' },
                { name: 'Classic Gold Bangle', sales: 28, revenue: '$53,200' }
            ]
        };
    }
}

export { AnalyticsService };
