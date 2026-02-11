const express = require('express');
const router = express.Router();
const { tickets } = require('../data/store');

// GET /tickets - Get all tickets
router.get('/', (req, res) => {
    // Simulate network delay
    setTimeout(() => {
        res.json(tickets);
    }, 300);
});

// GET /tickets/:id - Get single ticket
router.get('/:id', (req, res) => {
    const ticket = tickets.find(t => t.id === parseInt(req.params.id));
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
});

// POST /tickets/:id/reply - Add a reply
router.post('/:id/reply', (req, res) => {
    const ticket = tickets.find(t => t.id === parseInt(req.params.id));
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const { content, type } = req.body;

    if (!content) return res.status(400).json({ message: 'Content is required' });

    const newMsg = {
        id: Date.now(),
        senderType: 'agent',
        type: type || 'public',
        content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: {
            name: 'You',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
        }
    };

    ticket.messages.push(newMsg);

    // Update last message if public
    if (type === 'public') {
        ticket.lastMessage = `You: ${content}`;
    }

    res.status(201).json(newMsg);
});

// PATCH /tickets/:id/status - Update status
router.patch('/:id/status', (req, res) => {
    const ticket = tickets.find(t => t.id === parseInt(req.params.id));
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const { status } = req.body;
    if (status) ticket.status = status;

    res.json(ticket);
});

module.exports = router;
