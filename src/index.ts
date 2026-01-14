import express from 'express';
import { createServer } from 'node:http';
import { Server, Socket } from 'socket.io';
import { Room } from './classes/room';
import { Player } from './classes/player';

const app = express();
const server = createServer(app);

const io = new Server(server, {cors: {origin: "*"}});

server.listen(3000, () => {
    console.log('Server listening on port 3000');
})

let rooms: Room[] = [];

io.on('connection', (socket: Socket) => {
    console.log('New client connected', socket.id);
    //-------------------------------------------------
    socket.on("create-room", (username, callback) => {
        console.log('create room', username);
        createRoom(username, socket, callback);
    })
    //-------------------------------------------------
    socket.on("join-room", (username, id, callback) => {
        console.log('join room', username, id);
        joinRoom(username, socket, id, callback);
    });
    //-------------------------------------------------
    socket.on('start-game', (id, callback) => {
        console.log('start game', id);
        startGame(id, callback);
    });
    //-------------------------------------------------
    socket.on('stop-game', (id, callback) => {
        console.log('stop game', id);
        stopGame(id, callback);
    });
});

function createRoom(username: string, socket: Socket, callback: Function) {
    const roomArgs = {
        id: crypto.randomUUID(),
    };
    const room = new Room(roomArgs);
    rooms.push(room);
    joinRoom(username, socket, room.id, callback);
}

function joinRoom(username: string, socket: Socket, roomId: string, callback: Function) {
    const user = new Player(username);
    const room = rooms.find(room => room.id === roomId);
    if(!room) return callback({success: false});
    room.addPlayer(user);
    socket.join(room.id);
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}

function startGame(roomId: string, callback: Function) {
    const room = rooms.find(room => room.id === roomId);
    if(!room) return callback({success: false});
    room.startGame()
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}

function stopGame(roomId: string, callback: Function) {
    const room = rooms.find(room => room.id === roomId);
    if(!room) return callback({success: false});
    room.stopGame();
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}