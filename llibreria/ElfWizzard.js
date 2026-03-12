const { Character } = require("./Character");

class ElfWizzard extends Character{
    Health = 40
    Power = 45
    Speed = 15

    FireBall(enemy){
        let dany = this.Power * 0.100;
        enemy.Health -= dany
    }
    ElectricShot(enemy){
        let dany = this.Power * 0.20;
        enemy.Health -= dany;

    }
}

module.exports.ElfWizzard = ElfWizzard
