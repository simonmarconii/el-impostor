export class Player {
    username: string;
    impostor: boolean;

    constructor(username: string) {
        this.username = username;
        this.impostor = false;
    }

    putImpostor() {
        this.impostor = true;
    }

    putNoImpostor() {
        this.impostor = false;
    }

    getPlayer() {
        return {
            username: this.username,
        }
    }
}