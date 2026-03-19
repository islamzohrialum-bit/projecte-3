const { Character } = require("./Character");



class DwarfWarrior extends Character {
    constructor() {
        super("Guerrer Nan", 90, 20, 5);
    }

    /**
     * Procediment que fa que DwarftWarrior recuperi un 150% de hp
     */
    firstAbility() {
        let healing = this.atk * 0.150;
        this.hp += healing;
    }
    /**
     * Procediment que fa que enemy reciveixi un 100% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    secondAbility(enemy, avoided) {
        let damage = this.atk * 0.100;
        if (!avoided) {
            enemy.hp -= damage;
        }
    }
}

module.exports.DwarfWarrior = DwarfWarrior