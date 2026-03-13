const { Character } = require("./Character");

class HumanPaladin extends Character {
    hp = 75
    maxHp = 75
    atk = 25
    spd = 10

    DivineAttack(enemy) {
        let damage = this.atk * 0.70;
        enemy.hp -= damage
        let healing = this.atk * 0.25;
        this.hp += healing;
        this.hp = Math.min(this.hp, this.maxHp);
        console.log("Atac diví");
        console.log("Dany fet: " + damage);
        console.log("Vida recuperada: " + healing);
    }

    LastResort(enemy) {
        let enemyDamage = this.atk * 1.25;
        let ownDamage = this.atk * 0.50;

        enemy.hp -= enemyDamage;
        this.hp -= ownDamage;

        console.log("Últim recurs");
        console.log("Dany a l'enemic: " + enemyDamage);
        console.log("Dany propi: " + ownDamage);

    }
}

module.exports.HumanPaladin = HumanPaladin