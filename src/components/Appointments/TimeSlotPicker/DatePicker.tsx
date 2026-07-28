import React from 'react';

type Props = {
  value: string; // YYYY-MM-DD
  onChange: (date: string) => void;
  min?: string;
  max?: string;
};

const DatePicker: React.FC<Props> = ({ value, onChange, min, max }) => {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
      <input
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #ccc' }}
      />

      <div style={{ color: '#666', fontSize: 13 }}>Select a date to view available time slots</div>
    </div>
  );
};

export default DatePicker;
