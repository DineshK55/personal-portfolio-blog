const { dbGet, dbRun, dbAll } = require('../config/database');

const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }

    const result = await dbRun(
      'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject || '', message]
    );

    const newMessage = await dbGet('SELECT * FROM messages WHERE id = ?', [result.lastID]);
    return res.status(201).json({
      message: 'Message sent successfully!',
      data: newMessage
    });
  } catch (err) {
    console.error('createMessage error:', err.message);
    return res.status(500).json({ message: 'Error sending message' });
  }
};

const getMessages = async (req, res) => {
  try {
    const messages = await dbAll('SELECT * FROM messages ORDER BY created_at DESC');
    return res.json(messages);
  } catch (err) {
    console.error('getMessages error:', err.message);
    return res.status(500).json({ message: 'Error retrieving messages' });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await dbGet('SELECT * FROM messages WHERE id = ?', [id]);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    await dbRun('UPDATE messages SET is_read = 1 WHERE id = ?', [id]);
    const updated = await dbGet('SELECT * FROM messages WHERE id = ?', [id]);
    return res.json(updated);
  } catch (err) {
    console.error('markAsRead error:', err.message);
    return res.status(500).json({ message: 'Error updating message status' });
  }
};

module.exports = {
  createMessage,
  getMessages,
  markAsRead
};
