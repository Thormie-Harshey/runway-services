// HTTP routes for the payments service.
const express = require('express');
const { instrument } = require('./observability');

function createApp() {
  const app = express();
  instrument(app);
  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
  });

  app.get('/', (req, res) => {
    res.json({ service: 'payments', message: 'Payments service v2' });
  });

  return app;
}

module.exports = { createApp };
