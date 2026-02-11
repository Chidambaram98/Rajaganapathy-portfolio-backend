const express = require('express');
const router = express.Router();
const { Contact } = require('../model/contact.js');
const nodemailer = require('nodemailer');
const fs = require('fs');

// Email setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields required' });
    }

    // Save to DB
    const contact = new Contact({ name, email, message });
    await contact.save();

    res.json({ success: true, message: 'Message sent!' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all contacts (admin)
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Download resume
router.get('/resume', (req, res) => {
  const resumePath = './public/raja_ganapathy_resume.pdf';
  
  if (!fs.existsSync(resumePath)) {
    return res.status(404).json({ error: 'Resume not found' });
  }

  res.download(resumePath, 'Raja-Ganapathy-Resume.pdf');
});

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

module.exports = router;