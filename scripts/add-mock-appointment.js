#!/usr/bin/env node
// Simple script to append a new appointment to mock-data/api/appointments.json
// Usage: node scripts/add-mock-appointment.js '{"providerId":"provider-001","providerName":"Dr X","serviceType":"Routine Checkup","date":"2024-08-10","startTime":"09:00","endTime":"09:30","notes":"test"}'

const fs = require('fs');
const path = require('path');

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Provide appointment JSON as the first argument');
    process.exit(1);
  }
  let input;
  try { input = JSON.parse(arg); } catch (e) { console.error('Invalid JSON'); process.exit(1); }

  const file = path.join(__dirname, '..', 'mock-data', 'api', 'appointments.json');
  const raw = fs.readFileSync(file, 'utf8');
  const json = JSON.parse(raw);
  const now = new Date().toISOString();
  const id = `apt-${Date.now()}`;
  const item = {
    id,
    clientId: 'user-001',
    providerId: input.providerId,
    providerName: input.providerName,
    serviceType: input.serviceType,
    date: input.date,
    startTime: input.startTime,
    endTime: input.endTime,
    status: 'booked',
    notes: input.notes || '',
    location: input.location || '',
    reminderSent: false,
    createdAt: now,
    updatedAt: now
  };

  json.data = json.data || [];
  json.data.push(item);
  json.total = json.data.length;

  fs.writeFileSync(file, JSON.stringify(json, null, 2), 'utf8');
  console.log('Appended appointment with id', id);
}

main().catch((e) => { console.error(e); process.exit(1); });
