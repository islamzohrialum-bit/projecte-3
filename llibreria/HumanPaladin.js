const { Character } = require("./Character");

class HumanPaladin extends Character {
    hp = 75
    atk = 25
    spd = 10

    firstAbility() {}

    secondAbility() {}
}

module.exports.HumanPaladin = HumanPaladin