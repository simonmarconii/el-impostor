export class Player {
    username: string;

    constructor(username: string) {
        this.username = username;
    }

    getPlayer() {
        return {
            username: this.username,
        }
    }
}