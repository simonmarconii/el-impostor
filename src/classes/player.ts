export class Player {
    username: string;
    img: string;
    impostor: boolean;

    constructor(username: string, img: string) {
        this.username = username;
        this.img = img;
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
            img: this.img,
            impostor: this.impostor,
        }
    }
}