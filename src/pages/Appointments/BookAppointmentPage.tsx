import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import ProviderList from '../../components/Appointments/ProviderSearch/ProviderList';
import DatePicker from '../../components/Appointments/TimeSlotPicker/DatePicker';
import TimeSlotGrid from '../../components/Appointments/TimeSlotPicker/TimeSlotGrid';
import AppointmentDetailsForm from '../../components/Appointments/BookingForm/AppointmentDetailsForm';
import { selectProvider } from '../../store/slices/providerSlice';
import { createAppointment, fetchAppointments } from '../../store/slices/appointmentSlice';

const BookAppointmentPage: React.FC = () => {
  console.log('BookAppointmentPage rendered');
  const dispatch = useAppDispatch();
  const selected:any = useAppSelector((s:any) => s?.provider?.selected) || {};
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState<{ start: string; end: string } | null>(null);
  const [step, setStep] = useState(1);

  useEffect(() => { dispatch(fetchAppointments()); }, [dispatch]);

  const handleProviderSelect = (provider: any) => {
    dispatch(selectProvider(provider));
    setStep(2);
  };

  const handleConfirmSlot = (s: any) => {
    setSlot({ start: s.start, end: s.end });
    setStep(3);
  };

  const handleSubmitDetails = async (values: any) => {
    if (!selected || !date || !slot) return;
    const payload = {
      providerId: selected.id,
      providerName: selected.name,
      serviceType: values.serviceType,
      date,
      startTime: slot.start,
      endTime: slot.end,
      notes: values.notes,
      location: selected.location
    };

    const result = await dispatch(createAppointment(payload));
    // after create, write to mock-data file is a manual step or run provided script
    alert('Booking confirmed (in-app state). To persist to mock-data file, run the provided script or ask me to commit the appointment to mock-data/json.');
    setStep(1);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
      <div>
        {step === 1 && (
          <div>
            <h2>Choose a provider</h2>
            <ProviderList />
          </div>
        )}

        {step >= 2 && (
          <div>
            <h2>Choose date and time</h2>
            <DatePicker value={date} onChange={setDate} />
            <div style={{ marginTop: 8 }}>
              <TimeSlotGrid provider={selected} date={date} onSelect={handleConfirmSlot} />
            </div>
          </div>
        )}

      </div>

      <aside>
        <h3>Booking summary</h3>
        <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <div><strong>Provider:</strong> {selected?.name || '—'}</div>
          <div><strong>Date:</strong> {date || '—'}</div>
          <div><strong>Time:</strong> {slot ? `${slot.start} - ${slot.end}` : '—'}</div>
        </div>

        {step === 3 && (
          <AppointmentDetailsForm provider={selected} date={date} slot={slot} onSubmit={handleSubmitDetails} />
        )}

      </aside>
    </div>
  );
};

export default BookAppointmentPage;
