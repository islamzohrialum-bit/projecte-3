const { Character } = require("./Character");

class MediumArcher extends Character{
    hp = 50
    atk = 30
    spd = 30

    firstAbility() {}

    secondAbility() {}
}

module.exports.MediumArcher = MediumArcher