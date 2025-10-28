// Simple mock Express server for Telephone Billing System
// Provides /auth/login and /calls/new (and GET /calls) for local testing
const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_FILE = path.join(__dirname, 'calls.json');

app.use(cors());
app.use(express.json());

// load calls from file (or create empty)
async function loadCalls() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    return [];
  }
}

async function saveCalls(calls) {
  await fs.writeFile(DATA_FILE, JSON.stringify(calls, null, 2), 'utf8');
}

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// POST /auth/login
// Expects { email, password }
// Returns { token, user }
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password || password.length < 6) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  // simple demo user
  const token = 'mock-token-' + Date.now();
  const user = {
    id: 'u-' + Buffer.from(email).toString('hex').slice(0,8),
    email,
    name: email.split('@')[0],
    balance: 12.34,
    isAdmin: email === 'admin@example.com'
  };

  return res.json({ token, user });
});

// GET /calls - return stored calls
app.get('/calls', async (req, res) => {
  const calls = await loadCalls();
  res.json(calls);
});

// POST /calls/new - save a call record
// Expects call object with id, number, startAt, endAt, durationSeconds, charge
app.post('/calls/new', async (req, res) => {
  const call = req.body;
  if (!call || !call.id || !call.number) {
    return res.status(400).json({ error: 'Invalid call payload' });
  }

  const calls = await loadCalls();
  calls.unshift(call);
  try {
    await saveCalls(calls);
    res.status(201).json(call);
  } catch (err) {
    console.error('Failed to save call', err);
    res.status(500).json({ error: 'Failed to save call' });
  }
});

app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
});
