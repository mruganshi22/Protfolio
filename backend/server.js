require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Contact = require('./models/Contact'); // Mongoose Model

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows frontend to communicate with localhost API
app.use(express.json()); // Parses incoming JSON data

// -----------------------------------
// Database Connection
// -----------------------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Backend Successfully!'))
  .catch((error) => console.error('❌ MongoDB Connection Error:', error.message));

// -----------------------------------
// API Routes
// -----------------------------------

// Root Route
app.get('/', (req, res) => {
  res.send('Backend Server is Running! The React Frontend should be accessed separately.');
});

// Basic Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'active', message: 'Backend is running' });
});

// POST Route to Submit Contact Application
app.post('/api/contact/submit', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Quick validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'All fields are required.' });
    }

    // Save to Database
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    console.log('✅ New message saved from:', email);
    res.status(201).json({ success: true, message: 'Message sent successfully!' });

  } catch (error) {
    console.error('❌ Error saving contact:', error.message);
    res.status(500).json({ success: false, error: 'Internal Server Error. Could not send message.' });
  }
});

// -----------------------------------
// Start Server
// -----------------------------------
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
