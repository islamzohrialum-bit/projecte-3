const { Character } = require("./Character");

class HumanPaladin extends Character {
    Health = 75
    MaxHealth = 75
    Power = 25
    Speed = 10

    DivineAttack(enemy) {
        let dany = this.Power * 0.70;
        enemy.Health -= dany
        let curacio = this.Power * 0.25;
        this.Health += curacio;
        if (this.Health > this.MaxHealth) {
            this.Health = this.MaxHealth;
        }
        console.log("Atac diví");
        console.log("Dany fet: " + dany);
        console.log("Vida recuperada: " + curacio);
    }

    LastResort(enemy) {
        let danyEnemy = this.Power * 1.25;
        let danyPropi = this.Power * 0.50;

        enemy.Health -= danyEnemy;
        this.Health -= danyPropi;

        console.log("Últim recurs");
        console.log("Dany a l'enemic: " + danyEnemy);
        console.log("Dany propi: " + danyPropi);

    }
}

module.exports.HumanPaladin = HumanPaladin