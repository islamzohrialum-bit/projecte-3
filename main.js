const prompt = require("prompt-sync")({ sigint: true });
const { TerminalUtils } = require("./terminalUtils/TerminalUtils.js");
const UTILS = require("./utils/index.js");
const { COLOR } = require("./utils/colors.js");
const fs = require("fs");
const { time } = require("console");

async function main() {
    let character;
    let enemy;
    let options;
    let attacker;
    let defender;
    let victoryDefeat;
    let characterDamage;
    let enemyDamage;
    let totalHealing;
    let characterHp;
    let enemyHp;
    const typewriterSpeed = 40;
    const waitTime = 2000;
    
    console.clear();
    await TerminalUtils.typewriter(TerminalUtils.color("Benvingut al joc de combats!", COLOR.menuTitle), typewriterSpeed);
    await TerminalUtils.espera(waitTime);

    do {
        console.clear();
        options = UTILS.menu(character);
        switch (options) {
            case "1":
                console.clear();
                character = await UTILS.createCharacter(UTILS.showCharacterMenu(), typewriterSpeed);
                if (character !== undefined) {
                    UTILS.checkDirectory(character.fileType); // crea els directoris si no existeixen
                }
                break;

            case "2":
                console.clear();
                let statsCharacterOption = UTILS.showCharacterMenu();
                if (statsCharacterOption === "0") break;

                console.clear();
                let statsCharacterType = UTILS.getCharacterType(statsCharacterOption);
                let statsPaths = UTILS.getPath(statsCharacterType);

                console.clear();
                let statsOption = UTILS.showStadisticsMenu();
                switch (statsOption) {
                    case "1":
                        console.clear();
                        UTILS.showStadistics(statsPaths.pathGame);
                        break;
                    case "2":
                        console.clear();
                        UTILS.showTotalStadistics(statsPaths.pathTotal);
                        break;
                    case "3":
                        console.clear();
                        UTILS.showGamesPerCharacter();
                        break;
                    case "0":
                        break;
                }
                break;

            case "3":
                if (character === undefined) {
                    console.clear();
                    await TerminalUtils.typewriter(
                        TerminalUtils.color("No has creat cap personatge encara!", COLOR.defeat),
                        typewriterSpeed
                    );
                    await TerminalUtils.espera(waitTime);
                    console.clear();
                    character = await UTILS.createCharacter(UTILS.showCharacterMenu(), typewriterSpeed);
                    if (character !== undefined) {
                        UTILS.checkDirectory(character.fileType); // crea els directoris si no existeixen
                    } else break;
                }

                // Reset de variables de combat
                characterDamage = 0;
                enemyDamage = 0;
                totalHealing = 0;
                victoryDefeat = undefined;

                await TerminalUtils.typewriter(
                    TerminalUtils.color("Seleccionant enemig...", COLOR.turnEnemy),
                    typewriterSpeed
                );
                await TerminalUtils.espera(waitTime);
                enemy = await UTILS.createEnemy(typewriterSpeed);
                await TerminalUtils.espera(waitTime);

                attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
                defender = attacker === character ? enemy : character;

                // Mostra qui ataca primer
                await TerminalUtils.typewriter(
                    attacker === character
                        ? TerminalUtils.color("Atagues primer!", COLOR.turnPlayer)
                        : TerminalUtils.color("L'enemic ataca primer!", COLOR.turnEnemy),
                    typewriterSpeed
                );
                await TerminalUtils.espera(waitTime);
                console.clear();
                let startTime = UTILS.startTimer();

                do {
                    await TerminalUtils.typewriter(
                        attacker === character
                            ? TerminalUtils.color("És el teu torn", COLOR.turnPlayer)
                            : TerminalUtils.color("És el torn de l'enemig", COLOR.turnEnemy),
                        typewriterSpeed
                    );

                    const ability = UTILS.attackElection();
                    const isPlayer = attacker === character;
                    const [damage, healing, ownDamage] = await UTILS.executeTurn(attacker, defender, character, ability, typewriterSpeed);

                    if (isPlayer) {
                        characterDamage += damage;
                        totalHealing += healing;
                    } else {
                        enemyDamage += damage;
                    }

                    [attacker, defender] = [defender, attacker];

                    await TerminalUtils.espera(waitTime);

                    if (character.hp <= 0 && enemy.hp <= 0) {
                        await TerminalUtils.typewriter(TerminalUtils.color("Els dos heu mort! L'enemic guanya.", COLOR.defeat), typewriterSpeed);
                        victoryDefeat = "Derrota";
                    } else if (character.hp <= 0) {
                        await TerminalUtils.typewriter(TerminalUtils.color("Has perdut la batalla!", COLOR.defeat), typewriterSpeed);
                        victoryDefeat = "Derrota";
                    } else if (enemy.hp <= 0) {
                        await TerminalUtils.typewriter(TerminalUtils.color("Has guanyat la batalla!", COLOR.victory), typewriterSpeed);
                        victoryDefeat = "Victoria";
                    }

                    characterHp = Math.max(0, character.hp);
                    enemyHp = Math.max(0, enemy.hp);

                } while (character.hp > 0 && enemy.hp > 0);

                let timePlayed = UTILS.stopTimer(startTime);

                // Resum final del combat
                await TerminalUtils.typewriter(
                    "Has causat un total de " + TerminalUtils.color(characterDamage, COLOR.damageDealt) +
                    " de dany i has rebut un total de " + TerminalUtils.color(enemyDamage, COLOR.damageRecv) + " de dany",
                    typewriterSpeed
                );
                if (totalHealing > 0) {
                    await TerminalUtils.typewriter(
                        "T'has curat un total de " + TerminalUtils.color(totalHealing, COLOR.healing) + " de vida",
                        typewriterSpeed
                    );
                }
                await TerminalUtils.espera(waitTime);

                // Guardar estadístiques
                let gamePaths = UTILS.getPath(character.fileType);
                let date = new Date().toLocaleDateString();
                UTILS.saveData(date, timePlayed, enemy.type, victoryDefeat, characterHp, enemyHp, characterDamage, enemyDamage, totalHealing, gamePaths);
                UTILS.saveTotalCharacterStadistics(UTILS.totalCharactersStadistics(character.fileType));

                character = await UTILS.createCharacter(character.fileType, typewriterSpeed);

                await TerminalUtils.espera(waitTime);

                prompt(TerminalUtils.color("  ENTER per tornar al menú...  ", COLOR.menuOption));
                break;

            case "0":
                await TerminalUtils.typewriter(
                    TerminalUtils.color("Fins aviat!", COLOR.menuTitle),
                    typewriterSpeed
                );
                break;

            default:
                await TerminalUtils.typewriter(
                    TerminalUtils.color("Opció no vàlida. Torna a intentar-ho.", COLOR.defeat),
                    typewriterSpeed
                );
                await TerminalUtils.espera(waitTime);
                break;
        }
    } while (options !== "0");
}

main();