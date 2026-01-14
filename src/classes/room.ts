import { FOOTBALLER } from "../data/footballers";
import { Player } from "./player";

export type RoomState = "waiting" | "in-game" | "ended";

export class Room {
    id: `${string}-${string}-${string}-${string}-${string}`;
    players: Player[];
    state: RoomState;
    footballer: string | null;

    constructor(args: {id: `${string}-${string}-${string}-${string}-${string}`}) {
        this.id = args.id;
        this.players = [];
        this.state = "waiting";
        this.footballer = null;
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
        this.footballer = FOOTBALLER[randomIndex].nombre;
        this.putPlayerImpostor();
    }

    putPlayerImpostor() {
        const randomIndex = Math.floor(Math.random() * this.players.length);
        this.players[randomIndex].putImpostor();
    }

    stopGame() {
        if(this.state !== 'in-game') return;
        this.state = 'waiting';
        this.footballer = null;
        this.putAllNoImpostor();
    }

    putAllNoImpostor() {
        this.players.forEach(value => {
            value.putNoImpostor()
        });
    }

    getRoom() {
        return {
            id: this.id,
            players: this.players,
            state: this.state,
            footballer: this.footballer,
        };
    }
}