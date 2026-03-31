import { FOOTBALLER } from "../data/footballers.js";
import type { Player } from "./player.js";


export type RoomState = "waiting" | "in-game" | "ended";

export class Room {
    id: `${string}-${string}-${string}-${string}-${string}`;
    players: Player[];
    state: RoomState;
    footballer: string | null;
    popUp: boolean;
    isClose: boolean;
    startPlayer: string | null;

    constructor(id: `${string}-${string}-${string}-${string}-${string}`) {
        this.id = id;
        this.players = [];
        this.state = "waiting";
        this.footballer = null;
        this.popUp = false;
        this.isClose = false;
        this.startPlayer = null;
    }

    addPlayer(player: Player) {
        const exists = this.players.find(p => p.username === player.username);
        if(exists) return;
        this.players.push(player);
    }

    startGame() {
        if(this.state !== "waiting") return;
        this.state = "in-game";
        const randomIndex = Math.floor(Math.random() * FOOTBALLER.length);
        this.footballer = FOOTBALLER[randomIndex]!.nombre;
        this.popUp = true;
        this.putPlayerImpostor();
        this.putStartPlayer();
    }

    putPlayerImpostor() {
        const randomIndex = Math.floor(Math.random() * this.players.length);
        this.players[randomIndex]!.putImpostor();
    }

    stopGame() {
        if(this.state !== 'in-game') return;
        this.state = 'waiting';
        this.footballer = null;
        this.popUp = false;
        this.putAllNoImpostor();
        this.startPlayer = null;
    }

    close() {
        this.isClose = true;
        this.state = 'ended';
        this.players = [];
    }

    disconnect(username: string) {
        const exists = this.players.find(p => p.username === username);
        if(!exists) return;
        this.players = this.players.filter(player => player.username !== username);
    }

    putAllNoImpostor() {
        this.players.forEach(value => {
            value.putNoImpostor()
        });
    }

    putStartPlayer() {
        const randomIndex = Math.floor(Math.random() * this.players.length);
        this.startPlayer = this.players[randomIndex]!.username;
    }

    getRoom() {
        return {
            id: this.id,
            players: this.players,
            state: this.state,
            footballer: this.footballer,
            popUp: this.popUp,
            isClose: this.isClose,
            startPlayer: this.startPlayer,
        };
    }
}