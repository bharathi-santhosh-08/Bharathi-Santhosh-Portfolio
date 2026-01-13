import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: 'Too many contact requests, please try again later.'
});
app.use('/api/contact', limiter);

// File to store contact messages
const MESSAGES_FILE = path.join(process.cwd(), 'contact_messages.json');

// Ensure messages file exists
if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2));
}

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  const ip = req.ip;
  const userAgent = req.get('User-Agent');

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Create message object
  const contactMessage = {
    id: Date.now(),
    name,
    email,
    message,
    ip,
    userAgent,
    timestamp: new Date().toISOString(),
    status: 'unread'
  };

  try {
    // Read existing messages
    const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    
    // Add new message
    messages.push(contactMessage);
    
    // Write back to file
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    
    console.log('New contact message saved:', contactMessage);
    
    res.json({
      success: true,
      message: 'Message sent successfully!',
      id: contactMessage.id
    });
  } catch (error) {
    console.error('Error saving message:', error);
    return res.status(500).json({ error: 'Failed to save message' });
  }
});

// Get all messages (for admin panel)
app.get('/api/messages', (req, res) => {
  try {
    const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    // Sort by timestamp descending (newest first)
    messages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    res.json(messages);
  } catch (error) {
    console.error('Error reading messages:', error);
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Mark message as read
app.put('/api/messages/:id/read', (req, res) => {
  try {
    const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    const messageIndex = messages.findIndex(msg => msg.id == req.params.id);
    
    if (messageIndex === -1) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    messages[messageIndex].status = 'read';
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating message:', error);
    return res.status(500).json({ error: 'Failed to update message' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});