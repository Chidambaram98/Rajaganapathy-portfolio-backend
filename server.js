const express   = require('express');
const cors      = require('cors');
const connectDB = require('./config/db.js');
const routes    = require('./Routers/contact.js');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:3000'
// }));

// In server.js
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'https://chidambaram-portfolio-backend.onrender.com'],
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Static files
app.use('/public', express.static('public'));

// Routes
app.use('/api', routes);

// Home
app.get('/', (req, res) => {
  res.json({ 
    message: 'Portfolio API', 
    endpoints: ['/api/contact', '/api/resume', '/api/health'] 
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});