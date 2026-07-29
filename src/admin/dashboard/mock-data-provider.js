/**
 * MIRA JEWELLERS — DASHBOARD MOCK DATA PROVIDER
 * Sprint 6.5 — Luxury Mock Data Generation
 *
 * Provides high-fidelity, dynamic data for all dashboard widgets.
 * Maintains local session state so interactions (clearing notifications,
 * confirming orders, approving reviews) update the UI dynamically.
 */

class MockDataProvider {
    static _instance = null;

    static getInstance() {
        if (!MockDataProvider._instance) {
            MockDataProvider._instance = new MockDataProvider();
        }
        return MockDataProvider._instance;
    }

    constructor() {
        if (MockDataProvider._instance) {
            throw new Error('MockDataProvider is a singleton. Use getInstance().');
        }

        this._initializeData();
    }

    /**
     * Set up the initial state for notifications, reviews, and logs.
     * Storing this locally allows in-memory state changes during the user's session.
     */
    _initializeData() {
        // Mock notifications
        this._notifications = [
            { id: 'n1', title: 'High-Value Order Received', message: 'Order #1842 (Diamond Eternity Ring) awaits verification.', priority: 'high', read: false, time: '3 mins ago' },
            { id: 'n2', title: 'Showroom Private Viewing booked', message: 'VIP Consultation scheduled for tomorrow at 2:00 PM.', priority: 'medium', read: false, time: '25 mins ago' },
            { id: 'n3', title: 'Low Stock Alert', message: '18K Gold Hoop Earrings are down to 2 units.', priority: 'high', read: false, time: '1 hour ago' },
            { id: 'n4', title: 'System Health Check', message: 'Weekly automated database integrity audit passed.', priority: 'low', read: true, time: '4 hours ago' },
            { id: 'n5', title: 'New Customer Registered', message: 'Sarah Jenkins created an account (VIP potential).', priority: 'low', read: false, time: '5 hours ago' }
        ];

        // Mock pending reviews
        this._reviews = [
            { id: 'r1', customer: 'Eleanor Vance', product: 'Solitaire Diamond Ring', rating: 5, date: 'Today, 10:14 AM', content: 'Absolutely breathtaking. The cut is flawless and the private consultation experience was incredibly professional.' },
            { id: 'r2', customer: 'Julian Martinez', product: 'Classic Gold Bangle', rating: 4, date: 'Yesterday, 4:45 PM', content: 'Elegant design, excellent weight. Shipping was delayed by one day but packaging was exceptionally premium.' },
            { id: 'r3', customer: 'Clara Dupont', product: 'Emerald Drop Earrings', rating: 5, date: '2 days ago', content: 'A masterpiece. The emeralds are deep in color and catch the light perfectly. Extremely pleased.' }
        ];

        // Mock recent orders
        this._orders = [
            { id: '1842', customer: 'Alexander Wright', product: 'Diamond Eternity Ring', amount: 8900.00, status: 'pending', date: 'Today, 2:15 PM', priority: 'high' },
            { id: '1841', customer: 'Sophia Laurent', product: 'Sapphire Pendant Necklace', amount: 4500.00, status: 'confirmed', date: 'Today, 11:30 AM', priority: 'medium' },
            { id: '1840', customer: 'Marcus Sterling', product: '18K Gold Cufflinks', amount: 1850.00, status: 'delivered', date: 'Yesterday, 3:10 PM', priority: 'low' },
            { id: '1839', customer: 'Diana Prince', product: 'Emerald Tennis Bracelet', amount: 12500.00, status: 'confirmed', date: 'Yesterday, 10:05 AM', priority: 'high' },
            { id: '1838', customer: 'Arthur Pendragon', product: 'Classic Gold Band', amount: 950.00, status: 'delivered', date: '3 days ago', priority: 'low' }
        ];

        // Mock activity feed
        this._activities = [
            { type: 'order', message: 'Order #1842 received from Alexander Wright ($8,900.00)', time: '3 mins ago', icon: 'shopping-bag' },
            { type: 'auth', message: 'Admin login detected from IP 192.168.1.84', time: '12 mins ago', icon: 'key' },
            { type: 'appointment', message: 'VIP Showroom Viewing booked for Eleanor Vance', time: '25 mins ago', icon: 'calendar' },
            { type: 'media', message: 'Uploaded 4 high-res assets for Autumn Collection', time: '1 hour ago', icon: 'image' },
            { type: 'stock', message: '18K Gold Hoop Earrings flag set to [Low Stock]', time: '1 hour ago', icon: 'alert-triangle' },
            { type: 'product', message: 'Product "Platinum Tennis Bracelet" set to Draft', time: '3 hours ago', icon: 'edit' }
        ];
    }

    // ─── DATA GETTERS ─────────────────────────────────────────────

    /**
     * Get data for the welcome banner.
     * @param {Object} user — The current logged-in user
     * @returns {Object}
     */
    getWelcomeData(user) {
        const hour = new Date().getHours();
        let greeting = 'Good evening';
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 17) greeting = 'Good afternoon';

        const quotes = [
            'Simplicity is the ultimate sophistication.',
            'Quality is not an act, it is a habit.',
            'Details create the big picture.',
            'Design is not just what it looks like and feels like. Design is how it works.',
            'Simplicity is the keynote of all true elegance.'
        ];

        const randomQuote = quotes[Math.floor(Date.now() / 86400000) % quotes.length];

        return {
            greeting,
            adminName: user?.displayName || 'Administrator',
            roleLabel: user?.roleLabel || 'Super Admin',
            date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }),
            systemStatus: 'Operational',
            systemLoad: '0.04',
            motivationalMessage: randomQuote
        };
    }

    /**
     * Get statistics summaries and mini sparklines.
     * @returns {Object[]}
     */
    getStatsSummary() {
        return [
            {
                id: 'revenue',
                title: 'Total Revenue',
                value: '$284,500',
                change: '+14.2%',
                trend: 'up',
                sparkline: [20, 24, 22, 28, 26, 32, 30, 36, 34, 40, 38, 42],
                status: 'healthy',
                tooltip: 'Gross sales across all product lines this month.'
            },
            {
                id: 'orders',
                title: 'Total Orders',
                value: '312',
                change: '+8.4%',
                trend: 'up',
                sparkline: [12, 14, 11, 16, 15, 18, 17, 22, 20, 24, 21, 26],
                status: 'healthy',
                tooltip: 'Total online checkouts and showroom reserves.'
            },
            {
                id: 'products',
                title: 'Active Products',
                value: '1,420',
                change: '+2.4%',
                trend: 'up',
                sparkline: [95, 95, 96, 96, 96, 97, 97, 97, 98, 98, 99, 100],
                status: 'neutral',
                tooltip: 'Products published on storefront.'
            },
            {
                id: 'customers',
                title: 'New Customers',
                value: '84',
                change: '+18.5%',
                trend: 'up',
                sparkline: [5, 8, 7, 10, 8, 12, 10, 15, 12, 14, 15, 18],
                status: 'healthy',
                tooltip: 'Newly registered customer profiles.'
            },
            {
                id: 'appointments',
                title: 'Appointments',
                value: '18',
                change: '-5.2%',
                trend: 'down',
                sparkline: [8, 9, 7, 6, 8, 7, 5, 6, 7, 5, 6, 4],
                status: 'warning',
                tooltip: 'Scheduled private viewings this week.'
            },
            {
                id: 'inventory',
                title: 'Inventory Health',
                value: '98.4%',
                change: '+0.8%',
                trend: 'up',
                sparkline: [94, 95, 95, 96, 96, 97, 97, 98, 98, 98, 98, 99],
                status: 'healthy',
                tooltip: 'In-stock item availability and coverage.'
            },
            {
                id: 'growth',
                title: 'Sales Growth',
                value: '+12.6%',
                change: '+1.4%',
                trend: 'up',
                sparkline: [2, 3, 2, 4, 3, 5, 4, 6, 5, 7, 6, 8],
                status: 'healthy',
                tooltip: 'Month-over-month growth benchmark.'
            },
            {
                id: 'conversion',
                title: 'Conversion Rate',
                value: '3.12%',
                change: '+0.25%',
                trend: 'up',
                sparkline: [10, 11, 10, 12, 11, 13, 12, 14, 13, 15, 14, 16],
                status: 'healthy',
                tooltip: 'Session-to-order checkout percentage.'
            }
        ];
    }

    /**
     * Get financial chart coordinates for different timeframes.
     * @param {string} timeframe — 'daily'|'weekly'|'monthly'|'yearly'
     * @returns {Object}
     */
    getRevenueChartData(timeframe) {
        const dataMap = {
            daily: {
                labels: ['9 AM', '11 AM', '1 PM', '3 PM', '5 PM', '7 PM', '9 PM'],
                values: [1200, 3200, 4800, 4100, 6800, 8900, 9500],
                previous: [1000, 2500, 3800, 3500, 5200, 7100, 8000],
                total: '$9,500',
                growth: '+18.7%',
                comparison: 'vs yesterday'
            },
            weekly: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                values: [12000, 15000, 18000, 14000, 22000, 28000, 31000],
                previous: [10000, 12000, 15000, 13000, 18000, 22000, 25000],
                total: '$31,000',
                growth: '+24.0%',
                comparison: 'vs last week'
            },
            monthly: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                values: [62000, 78000, 89000, 95000],
                previous: [55000, 68000, 75000, 82000],
                total: '$95,000',
                growth: '+15.8%',
                comparison: 'vs last month'
            },
            yearly: {
                labels: ['Jan-Mar', 'Apr-Jun', 'Jul-Sep', 'Oct-Dec'],
                values: [240000, 310000, 280000, 360000],
                previous: [210000, 260000, 250000, 300000],
                total: '$360,000',
                growth: '+20.0%',
                comparison: 'vs last year'
            }
        };
        return dataMap[timeframe] || dataMap.weekly;
    }

    /**
     * Get operational summary counts for orders, products, inventory, customers.
     * @returns {Object}
     */
    getOperationalSummary() {
        return {
            orders: {
                today: 18,
                pending: 4,
                confirmed: 8,
                delivered: 5,
                cancelled: 1,
                revenue: '$28,450'
            },
            products: {
                total: 1420,
                active: 1250,
                draft: 120,
                featured: 50,
                collections: 24,
                lowStock: 8
            },
            inventory: {
                health: '98.4%',
                inStock: 1390,
                lowStock: 22,
                outOfStock: 8,
                recentlyUpdated: 4,
                alerts: [
                    { id: 'i1', product: '18K Gold Hoop Earrings', stock: 2, status: 'critical', price: '$850' },
                    { id: 'i2', product: 'Solitaire Diamond Ring (Size 7)', stock: 1, status: 'critical', price: '$5,900' },
                    { id: 'i3', product: 'Emerald Drop Earrings', stock: 4, status: 'warning', price: '$4,200' },
                    { id: 'i4', product: 'Silver Classic Cufflinks', stock: 5, status: 'warning', price: '$450' }
                ]
            },
            customers: {
                new: 84,
                returning: 228,
                vip: 32,
                satisfaction: '98.5%',
                recent: [
                    { name: 'Sarah Jenkins', email: 's.jenkins@vip.com', spent: '$12,500', status: 'VIP' },
                    { name: 'David Mercer', email: 'david.m@outlook.com', spent: '$2,800', status: 'Active' },
                    { name: 'Claire Dubois', email: 'claire@dubois-art.fr', spent: '$4,500', status: 'Active' }
                ]
            }
        };
    }

    // ─── LIST GETTERS ─────────────────────────────────────────────

    getRecentOrders() {
        return [...this._orders];
    }

    getPendingReviews() {
        return [...this._reviews];
    }

    getActivityFeed() {
        return [...this._activities];
    }

    getNotifications() {
        return [...this._notifications];
    }

    /**
     * Get events for the calendar widget.
     * @returns {Object[]}
     */
    getCalendarEvents() {
        return [
            { id: 'c1', title: 'Private Consultation', customer: 'Alexander Wright', time: '10:00 AM', type: 'consultation', page: 'appointments' },
            { id: 'c2', title: 'Jewellery Trial - Custom Ring', customer: 'Sophia Laurent', time: '1:30 PM', type: 'trial', page: 'appointments' },
            { id: 'c3', title: 'Delivery: Eternity Ring', customer: 'Marcus Sterling', time: '4:00 PM', type: 'delivery', page: 'orders' },
            { id: 'c4', title: 'Custom Design Meeting', customer: 'Diana Prince', time: 'Tomorrow, 11:00 AM', type: 'meeting', page: 'appointments' },
            { id: 'c5', title: 'Showroom Private Viewing', customer: 'VIP Client', time: 'Wednesday, 2:00 PM', type: 'consultation', page: 'appointments' }
        ];
    }

    /**
     * Get system health parameters (mock metrics).
     * @returns {Object}
     */
    getSystemHealth() {
        const ping = Math.floor(Math.random() * 8) + 12; // 12-20 ms
        return {
            status: 'Operational',
            services: {
                auth: 'OK',
                rbac: 'OK',
                media: 'OK',
                storage: 'OK',
                database: 'Connected',
                api: 'Connected',
                notifications: 'Connected'
            },
            metrics: {
                cpu: '2.8%',
                memory: '14.2 MB / 512 MB',
                network: `${ping}ms ping`,
                load: '0.04'
            }
        };
    }

    // ─── STATE MUTATIONS ──────────────────────────────────────────

    /**
     * Mark a single notification as read.
     * @param {string} id
     */
    markNotificationRead(id) {
        const note = this._notifications.find(n => n.id === id);
        if (note) note.read = true;
    }

    /**
     * Clear all notifications.
     */
    clearAllNotifications() {
        this._notifications = [];
    }

    /**
     * Moderate a review (approve or reject).
     * Removes the review from the list.
     * @param {string} id
     * @param {'approve'|'reject'} action
     */
    moderateReview(id, action) {
        this._reviews = this._reviews.filter(r => r.id !== id);

        // Add corresponding activity feed log
        const dateStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        this._activities.unshift({
            type: 'system',
            message: `Customer review #${id} was ${action}ed by admin`,
            time: `Today, ${dateStr}`,
            icon: action === 'approve' ? 'check' : 'x'
        });
    }

    /**
     * Transition order status.
     * @param {string} id
     * @param {string} status
     */
    updateOrderStatus(id, status) {
        const order = this._orders.find(o => o.id === id);
        if (order) {
            const oldStatus = order.status;
            order.status = status;

            const dateStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            this._activities.unshift({
                type: 'order',
                message: `Order #${id} status changed: ${oldStatus} → ${status}`,
                time: `Today, ${dateStr}`,
                icon: 'shopping-bag'
            });
        }
    }
}

export { MockDataProvider };
