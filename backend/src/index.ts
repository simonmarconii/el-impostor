import express from 'express';
import { createServer } from 'node:http';
import { Server, Socket } from 'socket.io';
import { Player } from './classes/player.js';
import { Room } from './classes/room.js';
import { config } from 'dotenv';

const app = express();
const server = createServer(app);

const io = new Server(server, {cors: {origin: "*"}});

config();

server.listen( process.env.PORT || 3000, () => {
    console.log('Server listening on port', process.env.PORT);
})

let rooms: Room[] = [];

type CreateRoomArgs = {
    username: string;
    img: string;
}

type JoinRoomArgs = {
    username: string;
    img: string;
    id: `${string}-${string}-${string}-${string}-${string}`;
}

export type modeGameType = 'footballers' | 'streamers' | 'football-badge';

type StartGameArgs = {
    id: `${string}-${string}-${string}-${string}-${string}`;
    mode: modeGameType;
}

type DisconnectPlayerArgs = {
    username: string;
    id: `${string}-${string}-${string}-${string}-${string}`;
}

io.on('connection', (socket: Socket) => {
    //-------------------------------------------------
    socket.on("create-room", (args, callback) => {
        //console.log('create room', args.username);
        createRoom(args, socket, callback);
    })
    //-------------------------------------------------
    socket.on("join-room", (args, callback) => {
        //console.log('join room', args.username, args.id);
        joinRoom(args, socket, callback);
    });
    //-------------------------------------------------
    socket.on('start-game', (args, callback) => {
        //console.log('start game', args.id);
        startGame(args, callback);
    });
    //-------------------------------------------------
    socket.on('stop-game', (id, callback) => {
        //console.log('stop game', id);
        stopGame(id, callback);
    });
    //-------------------------------------------------
    socket.on('close-room', (id, callback) => {
        //console.log('close room', id);
        closeRoom(id, callback);
    })
    //-------------------------------------------------
    socket.on('disconnect-player', (args, callback) => {
        //console.log('player disconnect');
        disconnectPlayer(args, callback);
    })
});

function createRoom(args: CreateRoomArgs, socket: Socket, callback: Function) {
    const joinRoomArgs: JoinRoomArgs = {
        id: crypto.randomUUID(),
        username: args.username,
        img: args.img,
    };
    const room = new Room(joinRoomArgs.id);
    rooms.push(room);
    joinRoom(joinRoomArgs, socket, callback);
}

function joinRoom(args: JoinRoomArgs, socket: Socket, callback: Function) {
    const user = new Player(args.username, args.img);
    const room = rooms.find(room => room.id === args.id);
    if(!room) return callback({success: false, message: 'Room not found'});
    if(room.players.length >= 10) return callback({success: false, message: 'Room is full'});
    room.addPlayer(user);
    socket.join(room.id);
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}

function startGame(args: StartGameArgs, callback: Function) {
    const room = rooms.find(room => room.id === args.id);
    if(!room) {
        return callback({success: false, message: 'Room not found'});
    }
    if(room.players.length < 3) {
        return callback({success: false, message: 'Room has less than 3 players'});
    }
    room.startGame(args.mode);
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}

function stopGame(roomId: string, callback: Function) {
    const room = rooms.find(room => room.id === roomId);
    if(!room) {
        return callback({success: false, message: 'Room not found'});
    }
    room.stopGame();
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}

function closeRoom(roomId: string, callback: Function) {
    const room = rooms.find(room => room.id === roomId);
    if(!room) {
        return callback({success: false, message: 'Room not found'});
    }
    room.close();
    io.to(room.id).emit("update-room", room.getRoom());
    rooms = rooms.filter(room => room.id !== roomId);
    return callback({success: true, room: room.getRoom()});
}

function disconnectPlayer(args: DisconnectPlayerArgs, callback: Function) {
    const room = rooms.find(room => room.id === args.id);
    if(!room) {
        return callback({success: false, message: 'Room not found'});
    }
    room.disconnect(args.username);
    io.to(room.id).emit("update-room", room.getRoom());
    return callback({success: true, room: room.getRoom()});
}