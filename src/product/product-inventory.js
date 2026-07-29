/**
 * MIRA JEWELLERS — PRODUCT INVENTORY MODEL (MODULE 10)
 * Enterprise Inventory Management System supporting Stock, Reserved, Low Stock, Preorder, Made-to-Order, Vault Warehouse, and ERP sync hooks.
 */

export class ProductInventoryManager {
    /**
     * Inventory Availability Enum States
     */
    static STATES = Object.freeze({
        IN_STOCK: 'IN_STOCK',
        LOW_STOCK: 'LOW_STOCK',
        OUT_OF_STOCK: 'OUT_OF_STOCK',
        PREORDER: 'PREORDER',
        MADE_TO_ORDER: 'MADE_TO_ORDER',
        COMING_SOON: 'COMING_SOON'
    });

    /**
     * Resolve inventory state and messaging for product.
     * @param {Object} product 
     * @returns {Object} Inventory metrics
     */
    static getInventoryStatus(product) {
        if (!product) {
            return {
                state: ProductInventoryManager.STATES.OUT_OF_STOCK,
                availableCount: 0,
                isPurchaseable: false,
                badgeText: 'Out of Stock',
                estimatedShipping: 'Unavailable'
            };
        }

        const inv = product.inventory || {};
        const stock = Number(inv.stock ?? 0);
        const reserved = Number(inv.reserved ?? 0);
        const netAvailable = Math.max(0, stock - reserved);
        const lowThreshold = Number(inv.lowStockThreshold ?? 3);

        if (inv.isMadeToOrder) {
            return {
                state: ProductInventoryManager.STATES.MADE_TO_ORDER,
                availableCount: Infinity,
                isPurchaseable: true,
                badgeText: 'Handcrafted on Order',
                estimatedShipping: 'Ships in 14-21 Business Days',
                warehouse: inv.warehouse || 'Atelier Vault'
            };
        }

        if (inv.isPreorder) {
            return {
                state: ProductInventoryManager.STATES.PREORDER,
                availableCount: netAvailable,
                isPurchaseable: true,
                badgeText: 'Pre-Order Reserved',
                estimatedShipping: 'Dispatches in 7 Days',
                warehouse: inv.warehouse || 'Central Vault'
            };
        }

        if (netAvailable <= 0) {
            return {
                state: ProductInventoryManager.STATES.OUT_OF_STOCK,
                availableCount: 0,
                isPurchaseable: false,
                badgeText: 'Sold Out',
                estimatedShipping: 'Restocking Soon',
                warehouse: inv.warehouse || 'Central Vault'
            };
        }

        if (netAvailable <= lowThreshold) {
            return {
                state: ProductInventoryManager.STATES.LOW_STOCK,
                availableCount: netAvailable,
                isPurchaseable: true,
                badgeText: `Only ${netAvailable} Left in Vault`,
                estimatedShipping: 'Express Dispatch (24-48 Hours)',
                warehouse: inv.warehouse || 'Central Vault'
            };
        }

        return {
            state: ProductInventoryManager.STATES.IN_STOCK,
            availableCount: netAvailable,
            isPurchaseable: true,
            badgeText: 'In Stock - Ready to Ship',
            estimatedShipping: 'Dispatches Tomorrow',
            warehouse: inv.warehouse || 'Central Vault'
        };
    }
}
