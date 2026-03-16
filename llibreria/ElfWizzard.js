const { Character } = require("./Character");

class ElfWizzard extends Character {
    constructor() {
        super("Mag Elf", 40, 45, 15);
    }

    firstAbility(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage
    }
    secondAbility(enemy) {
        let damage = this.atk * 0.20;
        enemy.hp -= damage;

    }
}

module.exports.ElfWizzard = ElfWizzard
