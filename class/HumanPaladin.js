const { Character } = require("./Character");

class HumanPaladin extends Character {
    constructor() {
        super("Paladí Humà", 75, 25, 10);
    }

    /**
     * Procediment que fa que HumanPaladin recuperi un 25% de la hp
     * Procediment que fa que l'enemy reciveixi un 70% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 0.70;
        if (!avoided) {
            enemy.hp -= damage;
        }
        let healing = this.atk * 0.25;
        this.heal(healing);
        console.log("Atac diví");
        console.log("Dany fet: " + damage);
        console.log("Vida recuperada: " + healing);
    }

    /**
     * Procediment que fa que HumanPaladin reciveixi un 50% de damage
     * Procediment que fa que enemy reciveixi un 125% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    secondAbility(enemy, avoided) {
        let enemyDamage = this.atk * 1.25;
        let ownDamage = this.atk * 0.50;
        if (!avoided) {
            enemy.hp -= enemyDamage;
        }
        this.receiveDamage(ownDamage);
        console.log("Últim recurs");
        console.log("Dany a l'enemic: " + enemyDamage);
        console.log("Dany propi: " + ownDamage);

    }
}

module.exports.HumanPaladin = HumanPaladin