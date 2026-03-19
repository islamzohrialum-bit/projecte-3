const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");

function compareSpd(character, enemy) {
    if (character.spd > enemy.spd) {
        return true;
    } else {
        return false;
    }
}

function attackElection() {
    let number = Math.floor(Math.random() * 2) + 1;
    switch (number) {
        case 1:
            return 1;
        case 2:
            return 2;
    }
}

module.exports = {
    compareSpd,
    attackElection
};