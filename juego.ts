// EJERCICIO 1 

/*
abstract class Jugador {
    public nickname: string;
    private vida: number = 100;

    constructor(nickname: string) {
        this.nickname = nickname;
    }

    public getVida(): number {
        return this.vida;
    }

    protected setVida(nuevaVida: number): void {
        this.vida = nuevaVida;
    }
}

class Mundo1 extends Jugador {

    public aventura(): void {
        let vidaRestante = this.getVida() - (this.getVida() * 0.30);
        this.setVida(vidaRestante);
        console.log(`Aventura: Vida restante ${this.getVida()}%`);
    }

    public acuatico(): void {
        let vidaRestante = this.getVida() - (this.getVida() * 0.50);
        vidaRestante = vidaRestante + (vidaRestante * 0.10);
        this.setVida(vidaRestante);
        console.log(`Acuático: Vida restante ${this.getVida()}%`);
    }

    public endgame(): void {
        let vidaRestante = this.getVida() - (this.getVida() * 0.50);
        this.setVida(vidaRestante);
        console.log(`Endgame: Vida restante ${this.getVida()}%`);
    }
}
*/



// EJERCICIO 2 


abstract class Jugador {
    public nickname: string;
    private vida: number;

    constructor(nickname: string) {
        this.nickname = nickname;
        this.vida = 100; // inicia en 100%
    }

    // Método para obtener la vida
    public getVida(): number {
        return this.vida;
    }

    // Método protegido para modificar la vida
    protected setVida(nuevaVida: number): void {
        // Evita que la vida sea menor a 0 o mayor a 100
        if (nuevaVida < 0) {
            this.vida = 0;
        } else if (nuevaVida > 100) {
            this.vida = 100;
        } else {
            this.vida = nuevaVida;
        }
    }

    
    public mostrarEstado(): void {
        console.log(`Jugador: ${this.nickname} | Vida actual: ${this.vida.toFixed(2)}%`);
    }
}

class Mundo1 extends Jugador {

    public aventura(): void {
        console.log("\n--- Entrando a Aventura ---");
        let vida = this.getVida();
        vida = vida - (vida * 0.30);
        this.setVida(vida);
        this.mostrarEstado();
    }

    public acuatico(): void {
        console.log("\n--- Entrando a Nivel Acuático ---");
        let vida = this.getVida();
        vida = vida - (vida * 0.50);
        vida = vida + (vida * 0.10);
        this.setVida(vida);
        this.mostrarEstado();
    }

    public endgame(): void {
        console.log("\n--- Entrando a Endgame ---");
        let vida = this.getVida();
        vida = vida - (vida * 0.50);
        this.setVida(vida);
        this.mostrarEstado();
    }
}
