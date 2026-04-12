const prompt = require("prompt-sync")({ sigint: true });
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const { COLOR } = require("./colors.js");
const UTILS = require("./index.js");

function compareSpd(character, enemy) {
    if (character.spd > enemy.spd) {
        return true;
    } else {
        return false;
    }
}

function attackElection() {
    let number = Math.floor(Math.random() * 2) + 1;
    switch (number) {
        case 1:
            return 1;
        case 2:
            return 2;
    }
}

/**
 * @param {Character} defender El personatge que intenta evitar l'atac
 * @returns {boolean} Retorna true si el defensor ha evitat l'atac, false en cas contrari
 * @description Calcula si el defensor evita l'atac en base a la seva velocitat
 */
function avoidAttack(defender) {
    let number = Math.floor(Math.random() * 100) + 1;
    if (number < defender.spd) {
        return true;
    } else {
        return false;
    }
}

/**
 * @param {boolean} isPlayer Indica si l'atacant és el jugador
 * @param {Number} damage Dany causat a l'enemic
 * @param {Number} healing Curació pròpia
 * @param {Number} ownDamage Dany propi
 * @param {Character} attacker El personatge que ataca
 * @param {Character} defender El personatge que defensa
 * @param {Number} typewriterSpeed Velocitat del typewriter
 * @param {Number} waitTime Temps d'espera entre missatges
 * @description Mostra per pantalla els resultats d'un torn de combat
 */
async function showRoundInfo(isPlayer, damage, healing, ownDamage, attacker, defender, typewriterSpeed, waitTime) {
    if (damage !== 0) {
        await TerminalUtils.typewriter(
            isPlayer
                ? "Has causat " + TerminalUtils.color(damage, COLOR.damageDealt) + " de dany a l'enemig"
                : "L'enemig t'ha causat " + TerminalUtils.color(damage, COLOR.damageRecv) + " de dany",
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
        await TerminalUtils.typewriter(
            isPlayer
                ? "La vida de l'enemig és de " + TerminalUtils.color(defender.hp, COLOR.hpEnemy)
                : "La teva vida és de " + TerminalUtils.color(defender.hp, COLOR.hpCharacter),
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
    }
    if (healing !== 0) {
        await TerminalUtils.typewriter(
            isPlayer
                ? "T'has curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida"
                : "L'enemig s'ha curat " + TerminalUtils.color(healing, COLOR.healing) + " de vida",
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
        await TerminalUtils.typewriter(
            isPlayer
                ? "La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter)
                : "La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy),
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
    }
    if (ownDamage !== 0) {
        await TerminalUtils.typewriter(
            isPlayer
                ? "Has rebut " + TerminalUtils.color(ownDamage, COLOR.damageRecv) + " de dany en el procés"
                : "L'enemig ha rebut " + TerminalUtils.color(ownDamage, COLOR.damageDealt) + " de dany en el procés",
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
        await TerminalUtils.typewriter(
            isPlayer
                ? "La teva vida és de " + TerminalUtils.color(attacker.hp, COLOR.hpCharacter)
                : "La vida de l'enemig és de " + TerminalUtils.color(attacker.hp, COLOR.hpEnemy),
            typewriterSpeed
        );
        await TerminalUtils.espera(waitTime);
    }
    console.log();
}

/**
 * @param {Character} attacker El personatge que ataca
 * @param {Character} defender El personatge que defensa
 * @param {Character} character El personatge del jugador
 * @param {Number} ability 1 o 2, indica quina habilitat s'utilitza
 * @param {Number} typewriterSpeed Velocitat del typewriter
 * @returns {Array<Number>} [damage, healing, ownDamage] resultats del torn
 * @description Executa un torn de combat i mostra els resultats per pantalla
 */
async function executeTurn(attacker, defender, character, ability, typewriterSpeed) {
    const isPlayer = attacker === character;
    const avoided = avoidAttack(defender);

    if (avoided) {
        await TerminalUtils.typewriter(
            TerminalUtils.color(
                isPlayer ? "L'enemic ha evitat el teu atac!" : "Has evitat l'atac de l'enemic!",
                COLOR.avoided
            ),
            typewriterSpeed
        );
    }

    const infoRound = ability === 1 ? attacker.firstAbility(defender, avoided) : attacker.secondAbility(defender, avoided);

    const [damage, healing, ownDamage] = infoRound;

    await showRoundInfo(isPlayer, damage, healing, ownDamage, attacker, defender, typewriterSpeed, 1500);

    return [damage, healing, ownDamage];
}


module.exports = {
    compareSpd,
    attackElection,
    avoidAttack,
    showRoundInfo,
    executeTurn
};