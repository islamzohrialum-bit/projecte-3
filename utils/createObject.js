
const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
const COLOR = require("./colors.js").COLOR;

async function createCharacter(characterOption, typewriterSpeed) {
    let character = undefined;
    switch (characterOption) {
        case "1":
            character = new HumanPaladin();
            await TerminalUtils.typewriter("El teu personatge és un " + TerminalUtils.color("Paladí Humà", COLOR.humanPaladin), typewriterSpeed);
            break;
        case "2":
            character = new ElfWizzard();
            await TerminalUtils.typewriter("El teu personatge és un " + TerminalUtils.color("Mag Elf", COLOR.elfWizzard), typewriterSpeed);
            break;
        case "3":
            character = new DwarfWarrior();
            await TerminalUtils.typewriter("El teu personatge és un " + TerminalUtils.color("Guerrer Nan", COLOR.dwarfWarrior), typewriterSpeed);
            break;
        case "4":
            character = new RegularArcher();
            await TerminalUtils.typewriter("El teu personatge és un " + TerminalUtils.color("Arquer Mitjà", COLOR.regularArcher), typewriterSpeed);
            break;
        case "0":
            await TerminalUtils.typewriter("Tornant al menú principal...", typewriterSpeed);
            await TerminalUtils.espera(1000);
            break;
        default:
            await TerminalUtils.typewriter("Opció no vàlida, torna a intentar-ho", typewriterSpeed);
            await TerminalUtils.espera(1000);
            break;
    }
    return character;
}
async function createEnemy(typewriterSpeed) {
    let number = Math.floor(Math.random() * 4) + 1;
    let enemy;
    switch (number) {
        case 1:
            enemy = new HumanPaladin();
            await TerminalUtils.typewriter("L'enemig és un " + TerminalUtils.color("Paladí Humà", COLOR.humanPaladin), typewriterSpeed);
            break;
        case 2:
            enemy = new ElfWizzard();
            await TerminalUtils.typewriter("L'enemig és un " + TerminalUtils.color("Mag Elf", COLOR.elfWizzard), typewriterSpeed);
            break;
        case 3:
            enemy = new DwarfWarrior();
            await TerminalUtils.typewriter("L'enemig és un " + TerminalUtils.color("Guerrer Nan", COLOR.dwarfWarrior), typewriterSpeed);
            break;
        case 4:
            enemy = new RegularArcher();
            await TerminalUtils.typewriter("L'enemig és un " + TerminalUtils.color("Arquer Mitjà", COLOR.regularArcher), typewriterSpeed);
            break;
    }
    return enemy;
}

module.exports = {
    createCharacter,
    createEnemy
};