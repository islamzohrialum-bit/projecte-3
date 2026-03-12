const { Character } = require("./Character");

class MediumArcher extends Character {
    Health = 50
    Power = 30
    Speed = 20

    PreciseShot(enemy) {
        let dany = this.Power * 0.100;
        enemy.Health -= dany;
    }
    MultipleShot() {
        let dany = this.Power * 0.50;
        enemy.Health -= dany;
    }
}

module.exports.MediumArcher = MediumArcher