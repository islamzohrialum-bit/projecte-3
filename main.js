const prompt = require("prompt-sync")({ sigint: true });

function showCharacterMenu() {
    console.log("Crea el teu personatge: ");
    console.log("1. Paladí Humà");
    console.log("2. Mag Elf");
    console.log("3. Guerrer Nan");
    console.log("4. Arquer Mitjà");
    return prompt("Escull una opció: ");
}

function Menu() {
    console.log("1. Crear nou personatge");
    console.log("2. Veure estadístiques");
    console.log("3. Lluitar");
    console.log("4. Sortir");
    return prompt("Escull una opció: ");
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

switch (Menu()) {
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