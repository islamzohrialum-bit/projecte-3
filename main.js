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
    const typewriterSpeed = 40;

    do {
        options = UTILS.menu(character);
        switch (options) {
            case "1":
                character = await UTILS.createCharacter(UTILS.showCharacterMenu(), typewriterSpeed);
                break;
            case "2":
                console.log("Té un total de " + victories + "un total de derrotes de " + defeats);
                break;
            case "3":
                while (character === undefined) {
                    await TerminalUtils.typewriter("No has creat cap personatge", typewriterSpeed);
                    await TerminalUtils.typewriter("Entrant al menú de creació de personatge...", typewriterSpeed);
                    await TerminalUtils.espera(1000);
                    character = UTILS.createCharacter(UTILS.showCharacterMenu(), typewriterSpeed);
                }
                await TerminalUtils.typewriter("Seleccionant enemig...", typewriterSpeed);
                await TerminalUtils.espera(1000);
                enemy = await UTILS.createEnemy(typewriterSpeed);
                await TerminalUtils.espera(1000);
                attacker = UTILS.compareSpd(character, enemy) ? character : enemy;
                defender = attacker === character ? enemy : character;
                do {
                    await TerminalUtils.typewriter(
                        attacker === character
                            ? TerminalUtils.color("És el teu torn", COLOR.turnPlayer)
                            : TerminalUtils.color("És el torn de l'enemig", COLOR.turnEnemy),
                        typewriterSpeed
                    );

                    const ability = UTILS.attackElection();
                    const isPlayer = attacker === character; // boolean
                    const [damage, healing, ownDamage] = await UTILS.executeTurn(attacker, defender, character, ability, typewriterSpeed);

                    if (isPlayer) {
                        characterDamage += damage;
                        totalHealing += healing;
                    } else {
                        enemyDamage += damage;
                    }

                    [attacker, defender] = [defender, attacker];

                    await TerminalUtils.espera(1500);

                    if (character.hp <= 0 || (enemy.hp <= 0 && character.hp <= 0)) {
                        await TerminalUtils.typewriter(TerminalUtils.color("Has perdut la batalla!", COLOR.defeat), typewriterSpeed);
                        victories_defeats = "Derrota";
                    } else if (enemy.hp <= 0) {
                        await TerminalUtils.typewriter(TerminalUtils.color("Has guanyat la batalla!", COLOR.victory), typewriterSpeed);
                        victories_defeats = "Victoria";
                    }

                    characterHp = Math.max(0, character.hp);
                    enemyHp = Math.max(0, enemy.hp);

                } while (character.hp > 0 && enemy.hp > 0);
                await TerminalUtils.typewriter("Has causat un total de " + TerminalUtils.color(characterDamage, COLOR.damageDealt) + " de dany i has rebut un total de " + TerminalUtils.color(enemyDamage, COLOR.damageRecv) + " de dany", typewriterSpeed);
                break;
            case "0":
                break;
        }
    } while (options !== "0");
}

main();