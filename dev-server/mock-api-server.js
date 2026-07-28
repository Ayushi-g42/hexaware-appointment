// simple dev-only express server to serve and append to mock-data/api/appointments.json
// Run with: node dev-server/mock-api-server.js

const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const FILE = path.join(__dirname, '..', '..', 'mock-data', 'api', 'appointments.json');

app.get('/dev/mock/appointments', (req, res) => {
  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    const json = JSON.parse(raw);
    res.json(json);
  } catch (e) {
    res.status(500).json({ error: 'Failed to read mock appointments' });
  }
});

app.post('/dev/mock/appointments', (req, res) => {
  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    const json = JSON.parse(raw);
    const now = new Date().toISOString();
    const id = `apt-${Date.now()}`;
    const input = req.body;
    const item = {
      id,
      clientId: input.clientId || 'user-001',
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

    fs.writeFileSync(FILE, JSON.stringify(json, null, 2), 'utf8');

    res.status(201).json(item);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to append appointment' });
  }
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Dev mock API server listening on ${PORT}`));
