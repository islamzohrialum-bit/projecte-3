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

/**
 * @param {Character} defender El personatge que intenta evitar l'atac
 * @returns {boolean} Retorna true si el defensor ha evitat l'atac, false en cas contrari
 * @description Calcula si el defensor evita l'atac en base a la seva velocitat
 */
function avoidAttack(defender) {
    let number = Math.floor(Math.random() * 100) + 1;
    if (number < defender.spd) {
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