import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import appointmentApi from '../../services/api/appointmentApi';

export type Appointment = {
  id: string;
  clientId?: string;
  providerId: string;
  providerName: string;
  serviceType: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: string;
  notes?: string;
  location?: string;
  reminderSent?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type State = {
  items: Appointment[];
  loading: boolean;
  error: string | null;
};

const initialState: State = { items: [], loading: false, error: null };

export const fetchAppointments = createAsyncThunk('appointments/fetch', async (_, thunkAPI) => {
  const res = await appointmentApi.fetchAppointments();
  return res;
});

export const createAppointment = createAsyncThunk('appointments/create', async (payload: Partial<Appointment>, thunkAPI) => {
  const res = await appointmentApi.createAppointment(payload as Appointment);
  return res;
});

const slice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addLocalAppointment(state, action: PayloadAction<Appointment>) {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchAppointments.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchAppointments.rejected, (s, a) => { s.loading = false; s.error = String(a.error.message); })

      .addCase(createAppointment.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(createAppointment.fulfilled, (s, a) => { s.loading = false; s.items.push(a.payload); })
      .addCase(createAppointment.rejected, (s, a) => { s.loading = false; s.error = String(a.error.message); });
  }
});

export const { addLocalAppointment } = slice.actions;
export default slice.reducer;
