import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import ProviderList from '../../components/Appointments/ProviderSearch/ProviderList';
import DatePicker from '../../components/Appointments/TimeSlotPicker/DatePicker';
import TimeSlotGrid from '../../components/Appointments/TimeSlotPicker/TimeSlotGrid';
import AppointmentDetailsForm from '../../components/Appointments/BookingForm/AppointmentDetailsForm';
import { selectProvider, clearSelectedProvider } from '../../store/slices/providerSlice';
import { createAppointment, fetchAppointments } from '../../store/slices/appointmentSlice';
import { toast } from 'react-toastify';
import { Box, Grid, Paper, Typography, CircularProgress } from '@mui/material';

const BookAppointmentPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((s: any) => s.provider.selected);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState<{ start: string; end: string } | null>(null);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { dispatch(fetchAppointments()); }, [dispatch]);

  const handleProviderSelect = (provider: any) => {
    // selection handled in ProviderList via redux; keep step control here if necessary
    setStep(2);
  };

  const handleConfirmSlot = (s: any) => {
    setSlot({ start: s.start, end: s.end });
    setStep(3);
  };

  const handleSubmitDetails = async (values: any) => {
    if (!selected || !date || !slot) {
      toast.error('Missing selection');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        providerId: selected.id,
        providerName: selected.name,
        serviceType: values.serviceType,
        date,
        startTime: slot.start,
        endTime: slot.end,
        notes: values.notes,
        location: selected.location,
      };

      // dispatch createAppointment
      const res: any = await dispatch(createAppointment(payload));
      if (res && res.payload && res.payload.id) {
        toast.success('Booking confirmed');
        // refresh appointments so slot grid shows booked slot
        await dispatch(fetchAppointments());
        // reset flow
        dispatch(clearSelectedProvider());
        setDate('');
        setSlot(null);
        setStep(1);
      } else {
        toast.error('Failed to create booking');
      }
    } catch (e: any) {
      toast.error(e.message || 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 360px' }, gap: 2 }}>
      <Box>
        {step === 1 && (
          <Box>
            <Typography variant="h5">Choose a provider</Typography>
            <ProviderList />
          </Box>
        )}

        {step >= 2 && (
          <Box mt={2}>
            <Typography variant="h5">Choose date and time</Typography>
            <DatePicker value={date} onChange={setDate} />
            <Box mt={1}>
              <TimeSlotGrid provider={selected} date={date} onSelect={handleConfirmSlot} />
            </Box>
          </Box>
        )}

      </Box>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">Booking summary</Typography>
        <Box sx={{ border: '1px solid #eee', p: 2, borderRadius: 1, my: 1 }}>
          <div><strong>Provider:</strong> {selected?.name || '—'}</div>
          <div><strong>Date:</strong> {date || '—'}</div>
          <div><strong>Time:</strong> {slot ? `${slot.start} - ${slot.end}` : '—'}</div>
        </Box>

        {step === 3 && (
          <div>
            {submitting ? <CircularProgress /> : (
              <AppointmentDetailsForm provider={selected} date={date} slot={slot} onSubmit={handleSubmitDetails} />
            )}
          </div>
        )}

      </Paper>
    </Box>
  );
};

export default BookAppointmentPage;
