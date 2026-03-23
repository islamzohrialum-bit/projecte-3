const { Character } = require("./Character");

class RegularArcher extends Character {
    constructor() {
        super("Arquer Mitjà", 50, 30, 20);
    }

    /**
     * Procediment que fa que enemy reciveixi un 100% de damage 
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 0.100;
        if (!avoided) {
            enemy.hp -= damage;
            return [damage, 0, 0];
        } else {
            return [0, 0, 0];
        }
    }
    /**
     * Procediment que fa que enemy reciveixi un 50% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    secondAbility(enemy, avoided) {
        let damage = this.atk * 0.50;
        if (!avoided) {
            enemy.hp -= damage;
            return [damage, 0, 0];
        } else {
            return [0, 0, 0];
        }
    }
}

module.exports.RegularArcher = RegularArcher