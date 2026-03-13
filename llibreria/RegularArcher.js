const { Character } = require("./Character");

class RegularArcher extends Character {
    constructor() {
        super("Arquer Mitjà", 50, 30, 20);
    }

    accurateShot(enemy) {
        let damage = this.atk * 0.100;
        enemy.hp -= damage;
    }
    multipleShot(enemy) {
        let damage = this.atk * 0.50;
        enemy.hp -= damage;
    }
}

module.exports.RegularArcher = RegularArcher