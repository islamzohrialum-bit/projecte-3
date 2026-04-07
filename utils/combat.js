const prompt = require("prompt-sync")({ sigint: true });
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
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

function avoidAttack(defender, character) {
    let number = Math.floor(Math.random() * 100) + 1;
    
    if (number < defender.spd) {
        if (defender === character) TerminalUtils.log("Has evitat l'atac de l'enemig!");
        else TerminalUtils.typewriter(TerminalUtils.color("L'enemig ha evitat el teu atac!", ));
        return true;
    } else {
        return false;
    }
}


module.exports = {
    compareSpd,
    attackElection,
    avoidAttack
};