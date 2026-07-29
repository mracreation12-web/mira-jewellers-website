/**
 * MIRA JEWELLERS — NOTIFICATION SERVICE
 * Sprint 6.5 — In-App Notifications Service
 */

class NotificationService {
    constructor() {
        this._notifications = [
            { id: '1', title: 'High-Value Order Received', message: 'Order #1842 awaits verification.', priority: 'high', read: false, category: 'orders', time: '3 mins ago' },
            { id: '2', title: 'Showroom Private Viewing Booked', message: 'VIP Consultation scheduled for tomorrow at 2:00 PM.', priority: 'medium', read: false, category: 'appointments', time: '25 mins ago' },
            { id: '3', title: 'Critical Stock Level', message: 'Solitaire Diamond Ring is down to 1 unit.', priority: 'high', read: false, category: 'inventory', time: '1 hour ago' },
            { id: '4', title: 'Database Optimization Passed', message: 'Weekly automated maintenance completed successfully.', priority: 'low', read: true, category: 'system', time: '4 hours ago' }
        ];
    }

    static getInstance() {
        if (!NotificationService._instance) {
            NotificationService._instance = new NotificationService();
        }
        return NotificationService._instance;
    }

    getNotifications() {
        return [...this._notifications];
    }

    dismiss(id) {
        this._notifications = this._notifications.filter(n => n.id !== id);
    }

    markRead(id) {
        const notif = this._notifications.find(n => n.id === id);
        if (notif) notif.read = true;
    }

    clearAll() {
        this._notifications = [];
    }
}

NotificationService._instance = null;

export { NotificationService };
