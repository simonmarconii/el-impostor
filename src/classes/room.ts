import { Player } from "./player";

export type RoomState = "waiting" | "in-game" | "ended";

export class Room {
    id: `${string}-${string}-${string}-${string}-${string}`;
    players: Player[];
    state: RoomState;

    constructor(args: {id: `${string}-${string}-${string}-${string}-${string}`}) {
        this.id = args.id;
        this.players = [];
        this.state = "waiting";
    }

    addPlayer(player: Player) {
        const exists = this.players.find(p => p.username === player.username);
        if(exists) return;
        this.players.push(player);
    }

    getRoom() {
        return {
            id: this.id,
            players: this.players,
            state: this.state,
        };
    }
}