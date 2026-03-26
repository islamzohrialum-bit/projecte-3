const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin, 
    Character} = require("../class");

/**
 * menú principal del joc, on l'usuari pot crear un personatge, veure les estadístiques o lluitar contra un enemic
 * @param {Character} character 
 * @returns retorna la opcio de l'usuari del menú principal
 */
    function menu(character) {
    console.log("╔══════════════════════════════╗");
    console.log("║        MENÚ PRINCIPAL        ║");
    console.log("╠══════════════════════════════╣");
    if (character !== undefined) {
        console.log("║  1.  Canviar personatge      ║");
    } else {
        console.log("║  1.  Crear nou personatge    ║");
    }
    console.log("║  2.  Veure estadístiques     ║");
    console.log("║  3.  Lluitar                 ║");
    console.log("║  0.  Sortir                  ║");
    console.log("╚══════════════════════════════╝");

    return prompt("══> ");
}

/**
 * Menú de creació de personatge, on l'usuari pot elegir entre 4 classes diferents per crear el seu personatge
 * @returns retorna l'opció de l'usuari
 */
function showCharacterMenu() {
    console.log("╔══════════════════════════════╗");
    console.log("║      CREACIÓ PERSONATGE      ║");
    console.log("╠══════════════════════════════╣");
    console.log("║  1.  Paladí Humà             ║");
    console.log("║  2.  Mag Elf                 ║");
    console.log("║  3.  Guerrer Nan             ║");
    console.log("║  4.  Arquer Mitjà            ║");
    console.log("║  0.  Sortir                  ║");
    console.log("╚══════════════════════════════╝");
    return prompt("══> ");
}


function showStadistics(params) {
    
}
module.exports = {
    menu,
    showCharacterMenu,
    showStadistics
};