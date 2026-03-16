const { Character } = require("./Character");

class HumanPaladin extends Character {
    constructor() {
        super("Paladí Humà", 75, 25, 10);
    }

    firstAbility(enemy) {
        let damage = this.atk * 0.70;
        enemy.hp -= damage
        let healing = this.atk * 0.25;
        this.heal(healing);
        this.hp = Math.min(this.hp, this.maxHp);
        console.log("Atac diví");
        console.log("Dany fet: " + damage);
        console.log("Vida recuperada: " + healing);
    }

    secondAbility(enemy) {
        let enemyDamage = this.atk * 1.25;
        let ownDamage = this.atk * 0.50;

        enemy.hp -= enemyDamage;
        this.receiveDamage(ownDamage);
        console.log("Últim recurs");
        console.log("Dany a l'enemic: " + enemyDamage);
        console.log("Dany propi: " + ownDamage);

    }
}

module.exports.HumanPaladin = HumanPaladin