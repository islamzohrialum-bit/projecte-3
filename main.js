const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("./class");
const UTILS = require("./utils/index.js");
const fs = require("fs");
// ➵
let character;
let enemy;
let options;
let attacker;
let defender;
let victories_defeats; //bolean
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
            }
            console.log("Seleccionant enemig...");
            enemy = UTILS.createEnemy();
            attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
            defender = attacker === character ? enemy : character;
            while (character.hp > 0 && enemy.hp > 0) {
                console.log(attacker === character ? "Tu ataques primer" : "L'enemig ataca primer");
                if (UTILS.attackElection() === 1) {
                    attacker.firstAbility(defender, UTILS.avoidAttack(defender));
                } else {
                    attacker.secondAbility(defender, UTILS.avoidAttack(defender));
                }
                if (attacker === character) {
                    attacker = enemy;
                    defender = character;
                } else {
                    attacker = character;
                    defender = enemy;
                }
            }
            if (character.hp <= 0) {
                console.log("Has perdut la batalla!");
            }
            if (enemy.hp <= 0) {
                console.log("Has guanyat la batalla!");
            }
            break;
        case "0":
            break;
    }
} while (options !== "0");