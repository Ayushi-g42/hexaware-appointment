import React, { useEffect, useMemo, useState } from 'react';
import { Provider } from '../ProviderSearch/ProviderCard';
import { generateSlotsForDate, Slot } from '../../../utils/timeUtils';

type Props = {
  provider: Provider;
  date: string; // YYYY-MM-DD
  onSelect?: (slot: Slot) => void;
};

const TimeSlotGrid: React.FC<Props> = ({ provider, date, onSelect }) => {
  const [bookedSlots, setBookedSlots] = useState<{ start: string; end: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!provider || !date) return;
    const fetchAppointments = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/mock-data/api/appointments.json');
        if (!res.ok) throw new Error('Failed to load appointments');
        const json = await res.json();
        const items = (json.data || []).filter((a: any) => a.providerId === provider.id && a.date === date);
        setBookedSlots(items.map((it: any) => ({ start: it.startTime, end: it.endTime })));
      } catch (err: any) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [provider, date]);

  const slots = useMemo(() => {
    if (!provider || !date) return [] as Slot[];
    return generateSlotsForDate(provider, date, bookedSlots);
  }, [provider, date, bookedSlots]);

  if (!date) return <div>Please choose a date</div>;
  if (!provider) return <div>No provider selected</div>;

  return (
    <div>
      <h4>Available time slots for {provider.name} on {date}</h4>
      {loading && <div>Loading booked appointments...</div>}
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8 }}>
        {slots.length === 0 && <div style={{ color: '#666' }}>No available slots (provider is closed or fully booked)</div>}

        {slots.map((s) => (
          <button
            key={`${s.start}`}
            onClick={() => !s.booked && onSelect && onSelect(s)}
            disabled={s.booked}
            style={{
              padding: '8px 10px',
              borderRadius: 6,
              border: '1px solid #ccc',
              background: s.booked ? '#f5f5f5' : '#fff',
              color: s.booked ? '#999' : '#111',
              cursor: s.booked ? 'not-allowed' : 'pointer'
            }}
          >
            <div style={{ fontWeight: 600 }}>{s.start} - {s.end}</div>
            {s.booked && <div style={{ fontSize: 12, color: '#b00' }}>Booked</div>}
          </button>
        ))}
      </div>

    </div>
  );
};

export default TimeSlotGrid;
