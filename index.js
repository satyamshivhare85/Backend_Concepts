import express from 'express';
import { createServer } from 'node:http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
const app = express();
const server = createServer(app);
// a new instance of socket.io by passing the server (the HTTP server) object.
const io = new Server(server);
// hen I listen on the connection event for incoming sockets and log it to the console.
io.on('connection', (socket) => { //socket is client here
 socket.on("user-message",(message)=>{
 io.emit("message",message)
 })
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.resolve(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
});

server.listen(3001, () => {
  console.log('server running at http://localhost:3001');
});
