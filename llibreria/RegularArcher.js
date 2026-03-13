const { Character } = require("./Character");

class RegularArcher extends Character {
    hp = 50
    atk = 30
    spd = 20

    PreciseShot(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage;
    }
    MultipleShot() {
        let damage = this.atk * 0.50;
        enemy.hp -= damage;
    }
}

module.exports.RegularArcher = RegularArcher