/**
 * MIRA JEWELLERS — CALENDAR SERVICE
 * Sprint 6.5 — Scheduling Data Provider
 */

class CalendarService {
    static getEvents() {
        return [
            { id: 'e1', title: 'Private Consultation', customer: 'Alexander Wright', time: '10:00 AM', date: 'Today', type: 'consultation', status: 'confirmed' },
            { id: 'e2', title: 'Jewellery Trial - Custom Ring', customer: 'Sophia Laurent', time: '1:30 PM', date: 'Today', type: 'trial', status: 'pending' },
            { id: 'e3', title: 'Delivery: Eternity Ring', customer: 'Marcus Sterling', time: '4:00 PM', date: 'Today', type: 'delivery', status: 'completed' },
            { id: 'e4', title: 'Custom Design Meeting', customer: 'Diana Prince', time: '11:00 AM', date: 'Tomorrow', type: 'meeting', status: 'confirmed' },
            { id: 'e5', title: 'Store Holiday - Showroom Closed', customer: 'Mira Team', time: 'All Day', date: 'August 1', type: 'holiday', status: 'system' }
        ];
    }
}

export { CalendarService };
