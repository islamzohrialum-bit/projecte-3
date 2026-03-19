const { Character } = require("./Character");

class DwarfWarrior extends Character {
    constructor() {
        super("Guerrer Nan", 90, 20, 5);
    }

    firstAbility() {
        let healing = this.atk * 0.150;
        this.hp += healing;
    }
    secondAbility(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage;
    }
}

module.exports.DwarfWarrior = DwarfWarrior