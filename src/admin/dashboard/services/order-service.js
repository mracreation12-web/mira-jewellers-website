/**
 * MIRA JEWELLERS — ORDER SERVICE
 * Sprint 6.5 — Order Details Provider
 */

class OrderService {
    static getOrders() {
        return [
            { id: '1842', customer: 'Alexander Wright', product: 'Diamond Eternity Ring', amount: '$8,900.00', status: 'pending', date: 'Today, 2:15 PM' },
            { id: '1841', customer: 'Sophia Laurent', product: 'Sapphire Pendant Necklace', amount: '$4,500.00', status: 'confirmed', date: 'Today, 11:30 AM' },
            { id: '1840', customer: 'Marcus Sterling', product: '18K Gold Cufflinks', amount: '$1,850.00', status: 'delivered', date: 'Yesterday, 3:10 PM' },
            { id: '1839', customer: 'Diana Prince', product: 'Emerald Tennis Bracelet', amount: '$12,500.00', status: 'confirmed', date: 'Yesterday, 10:05 AM' },
            { id: '1838', customer: 'Arthur Pendragon', product: 'Classic Gold Band', amount: '$950.00', status: 'delivered', date: '3 days ago' }
        ];
    }

    static getSummary() {
        return {
            todayCount: 18,
            pendingCount: 4,
            confirmedCount: 8,
            deliveredCount: 5,
            revenue: '$28,450.00'
        };
    }
}

export { OrderService };
