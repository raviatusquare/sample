const express = require('express');
const os = require('os');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

app.use(express.json());

/** Root endpoint — quick sanity check in the browser */
app.get('/', (_req, res) => {
  res.json({
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

/** Health check for load balancers and monitoring */
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

/** Server info — useful to confirm which VM responded */
app.get('/api/info', (_req, res) => {
  res.json({
    hostname: os.hostname(),
    platform: os.platform(),
    uptimeSeconds: Math.floor(process.uptime()),
    nodeVersion: process.version,
    env: process.env.NODE_ENV || 'development',
  });
});

/** Echo POST body — handy for testing inbound traffic */
app.post('/api/echo', (req, res) => {
  res.json({
    received: req.body,
    timestamp: new Date().toISOString(),
  });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
