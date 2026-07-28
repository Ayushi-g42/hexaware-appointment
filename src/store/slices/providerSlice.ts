import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ProviderState = {
  selected: any | null;
};

const initialState: ProviderState = { selected: null };

const providerSlice = createSlice({
  name: 'provider',
  initialState,
  reducers: {
    selectProvider(state, action: PayloadAction<any>) {
      state.selected = action.payload;
    },
    clearSelectedProvider(state) { state.selected = null; }
  }
});

export const { selectProvider, clearSelectedProvider } = providerSlice.actions;
export default providerSlice.reducer;
