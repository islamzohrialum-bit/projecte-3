const prompt = require("prompt-sync")({ sigint: true });
const { TerminalUtils } = require("TerminalUtils");
const fs = require("fs");

function Directorios() {
    if (fs.existsSync("./Estadistiques")) {
    } else {
        fs.mkdirSync("./Estadistiques")
    }
}

function menu() {
    console.clear();
    console.log("╔══════════════════════════════╗");
    console.log("║        MENÚ PRINCIPAL        ║");
    console.log("╠══════════════════════════════╣");
    console.log("║  1.  Crear nou personatge    ║");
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
    switch (characterOption) {
        case "1":
            console.clear();
            console.log("Has creat Paladí Humà");
            break;
        case "2":
            console.clear();
            console.log("Has creat Mag Elf");
            break;
        case "3":
            console.clear();
            console.log("Has crear Guerrer Nan");
            break;
        case "4":
            console.clear();
            console.log("Has creat Arquer Mitjà");
            break;
    }
}

Directorios();

switch (menu()) {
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
        break;
    case "4":
        console.clear();
        break;
}