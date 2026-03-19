const { Character } = require("./Character");

class ElfWizzard extends Character {
    constructor() {
        super("Mag Elf", 40, 45, 15);
    }


    /**
     * Procediment que fa que enemy reciveixi un 100% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 0.100;
        if (!avoided) {
            enemy.hp -= damage
        }
    }

    /**
     * Procediment que fa que enemy reciveixi un 20% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    secondAbility(enemy, avoided) {
        let damage = this.atk * 0.20;
        if (!avoided) {
            enemy.hp -= damage;
        }
    }
}

module.exports.ElfWizzard = ElfWizzard
