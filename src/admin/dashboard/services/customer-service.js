/**
 * MIRA JEWELLERS — CUSTOMER SERVICE
 * Sprint 6.5 — Customer Summary & Moderation Data Provider
 */

class CustomerService {
    constructor() {
        this._reviews = [
            { id: '1', customer: 'Eleanor Vance', rating: 5, product: 'Solitaire Diamond Ring', text: 'Breathtaking work. The cut is flawless and the private consult experience was premium.', date: 'Today' },
            { id: '2', customer: 'Julian Martinez', rating: 4, product: 'Classic Gold Bangle', text: 'Elegant, nice weight. Custom gold finish is exactly what I wanted.', date: 'Yesterday' },
            { id: '3', customer: 'Clara Dupont', rating: 5, product: 'Emerald Drop Earrings', text: 'A true masterpiece. Deep rich green emeralds. Incredible customer support.', date: '2 days ago' }
        ];
    }

    static getInstance() {
        if (!CustomerService._instance) {
            CustomerService._instance = new CustomerService();
        }
        return CustomerService._instance;
    }

    getSummary() {
        return {
            newCount: 84,
            returningCount: 228,
            topCustomers: [
                { name: 'Sarah Jenkins', spent: '$12,500.00', orders: 4, tag: 'VIP' },
                { name: 'Claire Dubois', spent: '$8,100.00', orders: 3, tag: 'VIP' },
                { name: 'Marcus Sterling', spent: '$6,450.00', orders: 5, tag: 'Active' }
            ],
            satisfactionRate: '98.5%'
        };
    }

    getPendingReviews() {
        return [...this._reviews];
    }

    removeReview(id) {
        this._reviews = this._reviews.filter(r => r.id !== id);
    }
}

CustomerService._instance = null;

export { CustomerService };
