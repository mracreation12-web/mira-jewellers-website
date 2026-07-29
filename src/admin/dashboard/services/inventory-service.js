/**
 * MIRA JEWELLERS — INVENTORY SERVICE
 * Sprint 6.5 — Inventory Summaries & Stock Level Flags
 */

class InventoryService {
    static getSummary() {
        return {
            totalStock: 1420,
            lowStockCount: 22,
            outOfStockCount: 8,
            reservedStockCount: 14
        };
    }

    static getAlerts() {
        return [
            { id: 'i1', product: '18K Gold Hoop Earrings', stock: 2, limit: 10, status: 'critical', price: '$850' },
            { id: 'i2', product: 'Solitaire Diamond Ring (Size 7)', stock: 1, limit: 5, status: 'critical', price: '$5,900' },
            { id: 'i3', product: 'Emerald Drop Earrings', stock: 4, limit: 8, status: 'warning', price: '$4,200' },
            { id: 'i4', product: 'Silver Classic Cufflinks', stock: 5, limit: 12, status: 'warning', price: '$450' }
        ];
    }
}

export { InventoryService };
