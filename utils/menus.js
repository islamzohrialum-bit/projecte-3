const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin,
    Character } = require("../class");
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
const UTILS = require("./index.js");
const { COLOR } = require("./colors.js");
const fs = require("fs");

/**
 * menú principal del joc, on l'usuari pot crear un personatge, veure les estadístiques o lluitar contra un enemic
 * @param {Character} character 
 * @returns retorna la opcio de l'usuari del menú principal
 */
function menu(character) {
    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║        ", COLOR.menuBorder);
    TerminalUtils.write("MENÚ PRINCIPAL", COLOR.menuTitle);
    TerminalUtils.log("        ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);
    if (character !== undefined) {
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("1.  Canviar personatge", COLOR.menuOption);
        TerminalUtils.log("      ║", COLOR.menuBorder);
    } else {
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("1.  Crear nou personatge", COLOR.menuOption);
        TerminalUtils.log("    ║", COLOR.menuBorder);
    }
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("2.  Veure estadístiques", COLOR.menuOption);
    TerminalUtils.log("     ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("3.  Lluitar", COLOR.menuOption);
    TerminalUtils.log("                 ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("0.  Sortir", COLOR.menuOption);
    TerminalUtils.log("                  ║", COLOR.menuBorder);
    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);

    return prompt("══> ");
}

/**
 * @returns {string} L'opció escollida per l'usuari
 * @description Mostra el menú de creació de personatge amb els colors de la paleta
 */
function showCharacterMenu() {
    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║      ", COLOR.menuBorder);
    TerminalUtils.write("CREACIÓ PERSONATGE", COLOR.menuTitle);
    TerminalUtils.log("      ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("1.  Paladí Humà", COLOR.humanPaladin);
    TerminalUtils.log("             ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("2.  Mag Elf", COLOR.elfWizzard);
    TerminalUtils.log("                 ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("3.  Guerrer Nan", COLOR.dwarfWarrior);
    TerminalUtils.log("             ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("4.  Arquer Mitjà", COLOR.regularArcher);
    TerminalUtils.log("            ║", COLOR.menuBorder);
    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("0.  Sortir", COLOR.menuOption);
    TerminalUtils.log("                  ║", COLOR.menuBorder);
    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);

    return prompt("══> ");
}


/**
 * @param {String} statsFile Ruta de l'arxiu CSV de partides
 * @description Mostra les últimes 10 partides del personatge actual llegint el CSV
 */
async function showStadistics(statsFile) {
    if (!fs.existsSync(statsFile)) {
        TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("No hi ha partides registrades.", COLOR.defeat);
        TerminalUtils.log("  ║", COLOR.menuBorder);
        TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
        return;
    }

    let buffer = fs.readFileSync(statsFile);
    let lines = buffer.toString().split(/\r?\n/);
    let max = 10;
    let counter = 0;
    let i = 1;

    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║      ", COLOR.menuBorder);
    TerminalUtils.write("ÚLTIMES PARTIDES", COLOR.menuTitle);
    TerminalUtils.log("      ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);

    while (i < lines.length && counter < max) {
        let line = lines[i];
        if (!line.trim()) { 
            i++; 
            continue; 
        }

        let fields = line.split(";");
        let game = {
            date:           fields[0],
            timePlayed:     fields[1],
            enemy:          fields[2],
            victoryDefeat:  fields[3],
            hp:             fields[4],
            enemyHp:        fields[5],
            totalDamage:    fields[6],
            damageReceived: fields[7]
        };

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Data:        ", COLOR.menuTitle);
        TerminalUtils.log(game.date + "          ║", COLOR.menuOption);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Temps:       ", COLOR.menuTitle);
        TerminalUtils.log(game.timePlayed + " segons       ║", COLOR.menuOption);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Enemic:      ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.enemy, COLOR.enemyName) + "             ║", COLOR.menuBorder);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Resultat:    ", COLOR.menuTitle);
        TerminalUtils.log(
            TerminalUtils.color(game.victoryDefeat, game.victoryDefeat === "Victoria" ? COLOR.victory : COLOR.defeat) + "          ║",
            COLOR.menuBorder
        );

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("HP final:    ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.hp, COLOR.hpCharacter) + "                    ║", COLOR.menuBorder);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("HP enemic:   ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.enemyHp, COLOR.hpEnemy) + "                    ║", COLOR.menuBorder);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Dany causat: ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.totalDamage, COLOR.damageDealt) + "                    ║", COLOR.menuBorder);

        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Dany rebut:  ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.damageReceived, COLOR.damageRecv) + "                    ║", COLOR.menuBorder);

        TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);

        counter++;
        i++;

        if (i < lines.length && counter < max) {
            TerminalUtils.write("║  ", COLOR.menuBorder);
            prompt(TerminalUtils.color("ENTER per a la següent partida ", COLOR.menuOption) + TerminalUtils.color("║", COLOR.menuBorder));
            TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);
        }
    }

    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
    TerminalUtils.write("  ", COLOR.menuBorder);
    prompt(TerminalUtils.color("ENTER per tornar al menú...   ", COLOR.menuOption));
}

module.exports = {
    menu,
    showCharacterMenu,
    showStadistics
};