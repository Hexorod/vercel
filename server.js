import express from 'express';
import { createBareServer } from '@tomphttp/bare-server-node';
import { createServer } from 'node:http';
import { uvPath } from '@titaniumnetwork-dev/ultraviolet';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer();

// Bare server
const bare = createBareServer('/bare/');

// Serve static files
app.use(express.static(__dirname));
app.use('/uv/', express.static(uvPath));

// Routes
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'));
});

// Bare server upgrade
server.on('request', (req, res) => {
    if (bare.shouldRoute(req)) {
        bare.routeRequest(req, res);
    } else {
        app(req, res);
    }
});

server.on('upgrade', (req, socket, head) => {
    if (bare.shouldRoute(req)) {
        bare.routeUpgrade(req, socket, head);
    } else {
        socket.end();
    }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Da Boi Browser running on port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
