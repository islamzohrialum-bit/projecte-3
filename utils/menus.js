const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin, 
    Character} = require("../class");
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
const UTILS = require("./index.js");
const { COLOR } = require("./colors.js");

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


function showStadistics(params) {
    
}
module.exports = {
    menu,
    showCharacterMenu,
    showStadistics
};