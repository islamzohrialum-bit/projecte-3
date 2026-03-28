
const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");

function createCharacter(characterOption) {
    let character = undefined;
    switch (characterOption) {
        case "1":
            character = new HumanPaladin();
            console.log("El teu personatge és un Paladí Humà");
            break;
        case "2":
            character = new ElfWizzard();
            console.log("El teu personatge és un Mag Elf");
            break;
        case "3":
            character = new DwarfWarrior();
            console.log("El teu personatge és un Guerrer Nan");
            break;
        case "4":
            character = new RegularArcher();
            console.log("El teu personatge és un Arquer Mitjà");
            break;
    }
    return character;
}
function createEnemy() {
    let number = Math.floor(Math.random() * 4) + 1;
    let enemy;
    switch (number) {
        case 1:
            enemy = new HumanPaladin();
            console.log("L'enemig és un Paladí Humà");
            break;
        case 2:
            enemy = new ElfWizzard();
            console.log("L'enemig és un Mag Elf");
            break;
        case 3:
            enemy = new DwarfWarrior();
            console.log("L'enemig és un Guerrer Nan");
            break;
        case 4:
            enemy = new RegularArcher();
            console.log("L'enemig és un Arquer Mitjà");
            break;
    }
    return enemy;
}

module.exports = {
    createCharacter,
    createEnemy
};