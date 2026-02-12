const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// JSON endpoint that returns all environment variables
app.get('/env', (req, res) => {
  res.json(process.env);
});

// Optional: pretty HTML view of env vars
app.get('/env-html', (req, res) => {
  res.set('Content-Type', 'text/html');
  const pretty = JSON.stringify(process.env, null, 2);
  res.send(`<pre>${pretty}</pre>`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('JSON endpoint:  GET /env');
  console.log('HTML endpoint:  GET /env-html');
});

