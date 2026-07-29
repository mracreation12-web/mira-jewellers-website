/**
 * MIRA JEWELLERS — ACTIVITY SERVICE
 * Sprint 6.5 — Audit Logging Data Provider
 */

class ActivityService {
    static getActivities() {
        return [
            { id: 'a1', actor: 'Admin', action: 'Created product "Diamond Hoop Earrings"', timestamp: '3 mins ago', type: 'product' },
            { id: 'a2', actor: 'Alexander Wright', action: 'Placed Order #1842 ($8,900.00)', timestamp: '12 mins ago', type: 'order' },
            { id: 'a3', actor: 'System', action: 'Database backup successfully uploaded to secure storage', timestamp: '1 hour ago', type: 'system' },
            { id: 'a4', actor: 'Editor', action: 'Updated Collection "Autumn Equinox"', timestamp: '2 hours ago', type: 'collection' },
            { id: 'a5', actor: 'Admin', action: 'Logged in from IP 192.168.1.84', timestamp: '4 hours ago', type: 'auth' }
        ];
    }
}

export { ActivityService };
