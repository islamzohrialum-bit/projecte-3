const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("./class");
const UTILS = require("./utils/index.js");
const fs = require("fs");

let character;
let enemy;
let options;
do {
    let options = UTILS.menu(character);
    switch (options) {
        case "1":
            character = UTILS.createCharacter(UTILS.showCharacterMenu());
            break;
        case "2":
            console.log("Té un total de " + victories + "un total de derrotes de " + defeats);
            break;
        case "3":
            if (character === undefined) {
                console.log("No has creat cap personatge");
                console.log("Entrant al menú de creació de personatge...");
                UTILS.createCharacter(UTILS.showCharacterMenu());
            } else {
                console.log("Seleccionant enemig...");
            }
            enemy = UTILS.createEnemy();
            let attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
            let defender = attacker === character ? enemy : character;
            console.log(attacker === character ? "Tu ataques primer" : "L'enemig ataca primer");
            break;
        case "0":
            break;
    }
} while (options !== "0");