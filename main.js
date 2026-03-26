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
let characterDamage = 0;
let enemyDamage = 0;
let damage = 0;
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
            console.log("Seleccionant enemig..."); // temps d'espera
            enemy = UTILS.createEnemy();
            attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
            defender = attacker === character ? enemy : character;
            while (character.hp > 0 && enemy.hp > 0) {
                console.log(attacker === character ? "Tu ataques primer" : "L'enemig ataca primer");
                if (UTILS.attackElection() === 1) {
                    if (attacker === character) {
                        damage = attacker.firstAbility(defender, UTILS.avoidAttack(defender))[0];
                        characterDamage += damage;
                    } else {
                        enemyDamage += attacker.firstAbility(defender, UTILS.avoidAttack(defender))[0];
                    }
                }
                else if (attacker === character) {
                    damage = attacker.firstAbility(defender, UTILS.avoidAttack(defender))[0];
                    characterDamage += damage;
                }
                else {
                    enemyDamage += attacker.secondAbility(defender, UTILS.avoidAttack(defender))[0];
                }
                if (attacker === character) {
                    attacker = enemy;
                    defender = character;
                } else {
                    attacker = character;
                    defender = enemy;
                }
            }
            if (character.hp <= 0 || (enemy.hp <= 0 && character.hp <= 0)) {
                console.log("Has perdut la batalla!");
                victories_defeats = "Derrota";
            }
            if (enemy.hp <= 0) {
                console.log("Has guanyat la batalla!");
                victories_defeats = "Victoria";
            }
            console.log("Has causat un total de " + characterDamage + " de danys i has rebut un total de " + enemyDamage + " de dany");
        let characterHp = character.hp < 0 ? 0 : character.hp;
        let enemyHp = enemy.hp < 0 ? 0 : enemy.hp;
            break;
        case "0":
            break;
    }
} while (options !== "0");