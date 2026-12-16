'use client';

import { CalendarDays } from 'lucide-react';

export default function DateField({ label, value, min, onChange }) {
  const display = value ? value.split('-').reverse().join('/') : 'Chọn ngày';
  return <label className="date-field">
    <span className="date-label">{label}</span>
    <div className={`date-control${value ? ' has-value' : ''}`}>
      <span aria-hidden="true">{display}</span>
      <CalendarDays size={20} aria-hidden="true" />
      <input type="date" lang="vi" aria-label={label} value={value} min={min}
        onChange={event => onChange(event.target.value)}
        onClick={event => { try { event.currentTarget.showPicker?.(); } catch {} }} />
    </div>
  </label>;
}
