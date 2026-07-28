import React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

export type AppointmentFormValues = {
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  serviceType: string;
  notes?: string;
};

type Props = {
  provider: any;
  date: string; // YYYY-MM-DD
  slot: { start: string; end: string } | null;
  onSubmit: (values: AppointmentFormValues) => void;
};

const schema = yup.object().shape({
  clientName: yup.string().required('Full name is required').min(2),
  clientEmail: yup.string().email('Enter a valid email').required('Email is required'),
  clientPhone: yup.string().nullable(),
  serviceType: yup.string().required('Select service type'),
  notes: yup.string().nullable(),
});

const AppointmentDetailsForm: React.FC<Props> = ({ provider, date, slot, onSubmit }) => {
  const { register, handleSubmit, formState } = useForm<AppointmentFormValues>({ resolver: yupResolver(schema) });

  const services: string[] = (provider && provider.servicesOffered) || [];

  return (
    <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
      <h3>Appointment details</h3>
      <div style={{ fontSize: 13, color: '#666', marginBottom: 8 }}>
        Provider: {provider?.name || '—'} | Date: {date || '—'} | Time: {slot ? `${slot.start} - ${slot.end}` : '—'}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Full name
          <input type="text" {...register('clientName')} placeholder="Your name" style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          {formState.errors.clientName && <div style={{ color: 'red' }}>{formState.errors.clientName.message}</div>}
        </label>

        <label style={{ display: 'block', marginBottom: 8 }}>
          Email
          <input type="email" {...register('clientEmail')} placeholder="you@example.com" style={{ width: '100%', padding: 8, borderRadius: 6 }} />
          {formState.errors.clientEmail && <div style={{ color: 'red' }}>{formState.errors.clientEmail.message}</div>}
        </label>

        <label style={{ display: 'block', marginBottom: 8 }}>
          Phone (optional)
          <input type="text" {...register('clientPhone')} placeholder="Phone number" style={{ width: '100%', padding: 8, borderRadius: 6 }} />
        </label>

        <label style={{ display: 'block', marginBottom: 8 }}>
          Service type
          <select {...register('serviceType')} defaultValue="" style={{ width: '100%', padding: 8, borderRadius: 6 }}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {formState.errors.serviceType && <div style={{ color: 'red' }}>{formState.errors.serviceType.message}</div>}
        </label>

        <label style={{ display: 'block', marginBottom: 8 }}>
          Notes (optional)
          <textarea {...register('notes')} placeholder="Any notes for the provider" style={{ width: '100%', padding: 8, borderRadius: 6 }} />
        </label>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button type="submit" className="primary">Confirm booking</button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentDetailsForm;
