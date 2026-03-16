const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("llibreria");

function menu(character) {
    console.clear();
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
function showCharacterMenu() {
    console.clear();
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

function createCharacter(characterOption) {
    let character = undefined;
    switch (characterOption) {
        case "1":
            console.clear();
            character = new HumanPaladin();
            console.log("Has creat Paladí Humà");
            break;
        case "2":
            console.clear();
            character = new ElfWizzard();
            console.log("Has creat Mag Elf");
            break;
        case "3":
            console.clear();
            character = new DwarfWarrior();
            console.log("Has crear Guerrer Nan");
            break;
        case "4":
            console.clear();
            character = new RegularArcher();
            console.log("Has creat Arquer Mitjà");
            break;
    }
    return character;
}
do {
    let options = menu(character);
    switch (options) {
        case "1":
            console.clear();
            createCharacter(showCharacterMenu());
            break;
        case "2":
            console.clear();
            console.log("Té un total de " + victories + "un total de derrotes de " + defeats);
            break;
        case "3":
            console.clear();
            if (character === undefined) {
                console.log("No has creat cap personatge");
                console.log("Entrant al menú de creació de personatge...");
                createCharacter(showCharacterMenu());
            } else {
                console.log("Lluita en desenvolupament...");
            }
            break;
        case "4":
            console.clear();
            break;
    }
} while (options !== "0");