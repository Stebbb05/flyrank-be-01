const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Endpoint 1: Base / Index route returning a welcome message
app.get('/', (req, res) => {
  res.json({ message: "Welcome to the FlyRank Internal Link Engine API!" });
});

// Endpoint 2: Status / Metadata route returning track insights
app.get('/api/status', (req, res) => {
  res.json({ status: "active", track: "Backend AI Engineering", phase: "Setup" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server listening at http://localhost:${PORT}`);
});