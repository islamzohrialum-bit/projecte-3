const { Character } = require("./Character");

class DwarfWarrior extends Character {
    hp = 90
    atk = 20
    spd = 5

    CatchYourBreath() {
        let healing = this.atk * 0.150;
        this.hp += healing;
    }
    AxeStrike(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage;
    }
}

module.exports.DwarfWarrior = DwarfWarrior