// HTTP routes for the inventory service.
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
    res.json({ service: 'inventory', message: 'Hello from Runway' });
  });

  return app;
}

module.exports = { createApp };
