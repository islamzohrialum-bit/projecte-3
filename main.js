const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("./class");
const { TerminalUtils } = require("./terminalUtils/TerminalUtils.js");
const UTILS = require("./utils/index.js");
const { COLOR } = require("./utils/colors.js");
const fs = require("fs");

async function main() {
    let darkPurple = "#312F59";
    let lightPurple = "#8E95BF";
    let yellow = "#F2B33D";
    let orange = "#D97823";
    let darkOrange = "#D95323";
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
    let characterHp;
    let enemyHp;
    let typewriterSpeed = 50;

    do {
        options = UTILS.menu(character);
        switch (options) {
            case "1":
                character = await UTILS.createCharacter(UTILS.showCharacterMenu());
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
                await TerminalUtils.typewriter("Seleccionant enemig...", typewriterSpeed);
                await TerminalUtils.espera(1000);
                enemy = await UTILS.createEnemy();
                await TerminalUtils.espera(1000);
                attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
                defender = attacker === character ? enemy : character;
                do {
                    await TerminalUtils.typewriter(attacker === character ? TerminalUtils.color("És el teu torn", COLOR.turnPlayer) : TerminalUtils.color("És el torn de l'enemig", COLOR.turnEnemy), typewriterSpeed);
                    if (UTILS.attackElection() === 1) {
                        if (attacker === character) {
                            let avoided = UTILS.avoidAttack(defender);
                            if (avoided) {
                                if (defender === character) {
                                    await TerminalUtils.typewriter(TerminalUtils.color("Has evitat l'atac de l'enemic!", COLOR.avoided), typewriterSpeed);
                                } else {
                                    await TerminalUtils.typewriter(TerminalUtils.color("L'enemic ha evitat el teu atac!", COLOR.avoided), typewriterSpeed);
                                }
                            }
                            infoRound = attacker.firstAbility(defender, avoided);
                            damage = infoRound[0];
                            healing = infoRound[1];
                            ownDamage = infoRound[2];
                            totalHealing += healing;
                            characterDamage += damage;
                            if (damage !== 0) {
                                await TerminalUtils.typewriter("Has causat " + TerminalUtils.color(damage, COLOR.damageDealt) + " de dany a l'enemig", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(defender.hp, COLOR.hpEnemy), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                            if (healing !== 0) {
                                await TerminalUtils.typewriter("T'has curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                            if (ownDamage !== 0) {
                                await TerminalUtils.typewriter("Has rebut " + TerminalUtils.color(ownDamage, COLOR.damageRecv) + " de dany en el procés", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                        } else {
                            infoRound = attacker.firstAbility(defender, UTILS.avoidAttack(defender, character));
                            damage = infoRound[0];
                            healing = infoRound[1];
                            ownDamage = infoRound[2];
                            enemyDamage += damage;
                            if (damage !== 0) {
                                await TerminalUtils.typewriter("L'enemig t'ha causat " + TerminalUtils.color(damage, COLOR.damageRecv) + " de dany", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(defender.hp, COLOR.hpCharacter), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                            if (healing !== 0) {
                                await TerminalUtils.typewriter("L'enemig s'ha curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                            if (ownDamage !== 0) {
                                await TerminalUtils.typewriter("L'enemig ha rebut " + TerminalUtils.color(ownDamage, COLOR.damageDealt) + " de dany en el procés", typewriterSpeed);
                                await TerminalUtils.espera(500);
                                await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy), typewriterSpeed);
                                await TerminalUtils.espera(500);
                            }
                        }
                    }
                    else if (attacker === character) {
                        let avoided = UTILS.avoidAttack(defender);
                        if (avoided) {
                            if (defender === character) {
                                await TerminalUtils.typewriter(TerminalUtils.color("Has evitat l'atac de l'enemic!", COLOR.avoided), typewriterSpeed);
                            } else {
                                await TerminalUtils.typewriter(TerminalUtils.color("L'enemic ha evitat el teu atac!", COLOR.avoided), typewriterSpeed);
                            }
                        }
                        infoRound = attacker.firstAbility(defender, avoided);
                        damage = infoRound[0];
                        healing = infoRound[1];
                        ownDamage = infoRound[2];
                        totalHealing += healing;
                        characterDamage += damage;
                        if (damage !== 0) {
                            await TerminalUtils.typewriter("Has causat " + TerminalUtils.color(damage, COLOR.damageDealt) + " de dany a l'enemig", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(defender.hp, COLOR.hpEnemy), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                        if (healing !== 0) {
                            await TerminalUtils.typewriter("T'has curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                        if (ownDamage !== 0) {
                            await TerminalUtils.typewriter("Has rebut " + TerminalUtils.color(ownDamage, COLOR.damageRecv) + " de dany en el procés", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                    }
                    else {
                        infoRound = attacker.secondAbility(defender, UTILS.avoidAttack(defender, character));
                        damage = infoRound[0];
                        healing = infoRound[1];
                        ownDamage = infoRound[2];
                        enemyDamage += damage;
                        if (damage !== 0) {
                            await TerminalUtils.typewriter("L'enemig t'ha causat " + TerminalUtils.color(damage, COLOR.damageRecv) + " de dany", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La teva vida és de " + TerminalUtils.color(defender.hp, COLOR.hpCharacter), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                        if (healing !== 0) {
                            await TerminalUtils.typewriter("L'enemig s'ha curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                        if (ownDamage !== 0) {
                            await TerminalUtils.typewriter("L'enemig ha rebut " + TerminalUtils.color(ownDamage, COLOR.damageDealt) + " de dany en el procés", typewriterSpeed);
                            await TerminalUtils.espera(500);
                            await TerminalUtils.typewriter("La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy), typewriterSpeed);
                            await TerminalUtils.espera(500);
                        }
                    }
                    if (attacker === character) {
                        attacker = enemy;
                        defender = character;
                    } else {
                        attacker = character;
                        defender = enemy;
                    }
                    await TerminalUtils.espera(1500);
                    if (character.hp <= 0 || (enemy.hp <= 0 && character.hp <= 0)) {
                        await TerminalUtils.typewriter("Has perdut la batalla!", typewriterSpeed);
                        victories_defeats = "Derrota";
                    }
                    if (enemy.hp <= 0) {
                        await TerminalUtils.typewriter("Has guanyat la batalla!", typewriterSpeed);
                        victories_defeats = "Victoria";
                    }
                    characterHp = character.hp < 0 ? 0 : character.hp;
                    enemyHp = enemy.hp < 0 ? 0 : enemy.hp;
                } while (character.hp > 0 && enemy.hp > 0);
                await TerminalUtils.typewriter("Has causat un total de " + TerminalUtils.color(characterDamage, yellow) + " de danys i has rebut un total de " + TerminalUtils.color(enemyDamage, yellow) + " de dany", typewriterSpeed);
                break;
            case "0":
                break;
        }
    } while (options !== "0");
}

main();