const { Character } = require("./Character");

class DwarfWarrior extends Character {
    Health = 90
    Power = 20
    Speed = 5

    CatchYourBreath(){
        let curacio = this.Power * 0.150;
        this.Health += curacio;
    }
    AxeStrike(enemy){
        let dany = this.Power * 0.100;
        enemy.Health -= dany;
    }
}

module.exports.DwarfWarrior = DwarfWarrior