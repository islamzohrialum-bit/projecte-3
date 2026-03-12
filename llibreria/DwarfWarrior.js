const { Character } = require("./Character");

class DwarfWarrior extends Character{
    hp = 90
    atk = 20
    spd = 5

    firstAbility() {}

    secondAbility() {}
}

module.exports.DwarfWarrior = DwarfWarrior