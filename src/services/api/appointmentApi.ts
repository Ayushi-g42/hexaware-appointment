// Simple appointmentApi that reads mock JSON endpoints for fetch

const BASE = '/mock-data/api';

const appointmentApi = {
  async fetchAppointments() {
    const res = await fetch(`${BASE}/appointments.json`);
    if (!res.ok) throw new Error('Failed to load appointments');
    const json = await res.json();
    return json.data || [];
  },

  // In-dev createAppointment: returns the created object. Persistence to mock-data file must be done via script or manual commit.
  async createAppointment(payload) {
    // create id and timestamps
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
      updatedAt: now
    };

    // Not persisting to file from the frontend. Return as created item so the slice can update state.
    return item;
  }
};

export default appointmentApi;
