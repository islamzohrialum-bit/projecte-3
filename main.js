const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("./class");
const { TerminalUtils } = require("./terminalUtils/TerminalUtils.js");
const UTILS = require("./utils/index.js");
const fs = require("fs");

async function main() {

let character;
let enemy;
let options;
let attacker;
let defender;
let victories_defeats; //bolean
let infoRound;
let characterDamage = 0;
let enemyDamage = 0;
let damage = 0;
let totalHealing = 0;
let healing;
let ownDamage;
do {
    options = UTILS.menu(character);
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
                character = UTILS.createCharacter(UTILS.showCharacterMenu());
            }
            await TerminalUtils.typewriter("Seleccionant enemig...", 50);
            await TerminalUtils.espera(1000);
            enemy = UTILS.createEnemy();
            await TerminalUtils.espera(1000);
            attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
            defender = attacker === character ? enemy : character;
            do {
                console.log(attacker === character ? "És el teu torn" : "És el torn de l'enemig");
                if (UTILS.attackElection() === 1) {
                    if (attacker === character) {
                        infoRound = attacker.firstAbility(defender, UTILS.avoidAttack(defender, character));
                        damage = infoRound[0];
                        healing = infoRound[1];
                        ownDamage = infoRound[2];
                        totalHealing += healing;
                        characterDamage += damage;
                        if (damage !== 0) {
                            console.log("Has causat " + damage + " de dany a l'enemig");
                            console.log("La vida de l'enemig és de " + defender.hp);
                        }
                        if (healing !== 0) {
                            console.log("T'has curat " + healing + " de vida");
                            console.log("La teva vida és de " + attacker.hp);
                        }
                        if (ownDamage !== 0) {
                            console.log("Has rebut " + ownDamage + " de dany en el procés");
                            console.log("La teva vida és de " + attacker.hp);
                        }
                    } else {
                        infoRound = attacker.firstAbility(defender, UTILS.avoidAttack(defender, character));
                        damage = infoRound[0];
                        healing = infoRound[1];
                        ownDamage = infoRound[2];
                        enemyDamage += damage;
                        if (damage !== 0) {
                            console.log("L'enemig t'ha causat " + damage + " de dany");
                            console.log("La teva vida és de " + defender.hp);
                        }
                        if (healing !== 0) {
                            console.log("L'enemig s'ha curat " + healing + " de vida");
                            console.log("La vida de l'enemig és de " + attacker.hp);
                        }
                        if (ownDamage !== 0) {
                            console.log("L'enemig ha rebut " + ownDamage + " de dany en el procés");
                            console.log("La vida de l'enemig és de " + attacker.hp);
                        }
                    }
                }
                else if (attacker === character) {
                    infoRound = attacker.secondAbility(defender, UTILS.avoidAttack(defender, character));
                    damage = infoRound[0];
                    healing = infoRound[1];
                    ownDamage = infoRound[2];
                    totalHealing += healing;
                    characterDamage += damage;
                    if (damage !== 0) {
                        console.log("Has causat " + damage + " de dany a l'enemig");
                        console.log("La vida de l'enemig és de " + defender.hp);
                    }
                    if (healing !== 0) {
                        console.log("T'has curat " + healing + " de vida");
                        console.log("La teva vida és de " + attacker.hp);
                    }
                    if (ownDamage !== 0) {
                        console.log("Has rebut " + ownDamage + " de dany en el procés");
                        console.log("La teva vida és de " + attacker.hp);
                    }
                }
                else {
                    infoRound = attacker.secondAbility(defender, UTILS.avoidAttack(defender, character));
                    damage = infoRound[0];
                    healing = infoRound[1];
                    ownDamage = infoRound[2];
                    enemyDamage += damage;
                    if (damage !== 0) {
                        console.log("L'enemig t'ha causat " + damage + " de dany");
                        console.log("La teva vida és de " + defender.hp);
                    }
                    if (healing !== 0) {
                        console.log("L'enemig s'ha curat " + healing + " de vida");
                        console.log("La vida de l'enemig és de " + attacker.hp);
                    }
                    if (ownDamage !== 0) {
                        console.log("L'enemig ha rebut " + ownDamage + " de dany en el procés");
                        console.log("La vida de l'enemig és de " + attacker.hp);
                    }
                }
                if (attacker === character) {
                    attacker = enemy;
                    defender = character;
                } else {
                    attacker = character;
                    defender = enemy;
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
        } while (character.hp > 0 && enemy.hp > 0);
            break;
        case "0":
            break;
    }
} while (options !== "0");
}

main();