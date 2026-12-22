const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const favicon = require('serve-favicon');
const stream = require('./ws/stream');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
    },
});

const PORT = process.env.PORT || 3000;

// Favicon
app.use(favicon(path.join(__dirname, 'favicon.ico')));

// Static assets
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Health check for cloud hosting (Render / Railway / Fly.io)
app.get('/healthz', (req, res) => {
    res.status(200).json({ status: 'ok', uptime: Math.round(process.uptime()) });
});

// Main entry point
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Socket.IO signaling namespace
io.of('/stream').on('connection', stream);

server.listen(PORT, '0.0.0.0', () => {
    console.log(`0xA13H4Y Meet server running on http://localhost:${PORT}`);
});
