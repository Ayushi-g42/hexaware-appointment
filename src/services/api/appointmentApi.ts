const BASE_DEV = 'http://localhost:4001/dev/mock';
const BASE = '/mock-data/api';

const appointmentApi = {
  async fetchAppointments() {
    // prefer dev server if available
    try {
      const res = await fetch(`${BASE_DEV}/appointments`);
      if (res.ok) return (await res.json()).data || (await res.json());
    } catch (e) {
      // fallback to static mock
    }

    const res = await fetch(`${BASE}/appointments.json`);
    if (!res.ok) throw new Error('Failed to load appointments');
    const json = await res.json();
    return json.data || [];
  },

  async createAppointment(payload) {
    // try dev server persistence first
    try {
      const res = await fetch(`${BASE_DEV}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Dev server failed to create appointment');
      return await res.json();
    } catch (e) {
      // fallback: create in-memory object
      const id = `apt-${Date.now()}`;
      const now = new Date().toISOString();
      const item = {
        id,
        clientId: payload.clientId || 'user-001',
        providerId: payload.providerId,
        providerName: payload.providerName,
        serviceType: payload.serviceType,
        date: payload.date,
        startTime: payload.startTime,
        endTime: payload.endTime,
        status: 'booked',
        notes: payload.notes || '',
        location: payload.location || '',
        reminderSent: false,
        createdAt: now,
        updatedAt: now,
      };
      return item;
    }
  },
};

export default appointmentApi;
