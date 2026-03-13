const { Character } = require("./Character");

class ElfWizzard extends Character {
    hp = 40
    atk = 45
    spd = 15

    FireBall(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage
    }
    ElectricShot(enemy) {
        let damage = this.atk * 0.20;
        enemy.hp -= damage;

    }
}

module.exports.ElfWizzard = ElfWizzard
