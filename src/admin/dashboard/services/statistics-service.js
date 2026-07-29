/**
 * MIRA JEWELLERS — STATISTICS SERVICE
 * Sprint 6.5 — Statistics Data Provider
 */

class StatisticsService {
    static getStats() {
        return [
            { id: 'revenue', title: 'Total Revenue', value: '$284,500', change: '+14.2%', trend: 'up', comparison: 'vs last month', icon: 'revenue' },
            { id: 'orders', title: 'Total Orders', value: '312', change: '+8.4%', trend: 'up', comparison: 'vs last month', icon: 'orders' },
            { id: 'products', title: 'Total Products', value: '1,420', change: '+2.4%', trend: 'up', comparison: 'vs last month', icon: 'products' },
            { id: 'customers', title: 'Total Customers', value: '1,240', change: '+18.5%', trend: 'up', comparison: 'vs last month', icon: 'customers' },
            { id: 'inventory', title: 'Inventory Health', value: '98.4%', change: '+0.8%', trend: 'up', comparison: 'vs last week', icon: 'inventory' },
            { id: 'appointments', title: 'Appointments Booked', value: '18', change: '-5.2%', trend: 'down', comparison: 'vs last week', icon: 'appointments' }
        ];
    }
}

export { StatisticsService };
