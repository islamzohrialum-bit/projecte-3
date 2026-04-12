const prompt = require("prompt-sync")({ sigint: true });
const { TerminalUtils } = require("../terminalUtils/TerminalUtils.js");
const { COLOR } = require("./colors.js");
const fs = require("fs");

/**
 * @param {Character} character El personatge actual del jugador, undefined si no n'hi ha cap
 * @returns {String} L'opció escollida per l'usuari
 * @description Mostra el menú principal del joc i retorna l'opció escollida,
 * mostrant el tipus del personatge actual si n'hi ha un i validant l'opció
 */
function menu(character) {
    console.log();
    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║        ", COLOR.menuBorder);
    TerminalUtils.write("MENÚ PRINCIPAL", COLOR.menuTitle);
    TerminalUtils.log("        ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write(character !== undefined ? "1.  Canviar personatge" : "1.  Crear nou personatge", COLOR.menuOption);
    TerminalUtils.log(character !== undefined ? "      ║" : "    ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("2.  Veure estadístiques", COLOR.menuOption);
    TerminalUtils.log("     ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("3.  Lluitar", COLOR.menuOption);
    TerminalUtils.log("                 ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("0.  Sortir", COLOR.menuOption);
    TerminalUtils.log("                  ║", COLOR.menuBorder);

    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);

    let option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));

    while (!["0", "1", "2", "3"].includes(option)) {
        TerminalUtils.log("Opció no vàlida. Torna a intentar-ho.", COLOR.defeat);
        option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));
    }

    return option;
}

/**
 * @returns {String} L'opció escollida per l'usuari
 * @description Mostra el menú de creació de personatge amb els colors de cada personatge
 * i retorna l'opció escollida, validant que sigui una opció vàlida
 */
function showCharacterMenu() {
    console.log();
    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║      ", COLOR.menuBorder);
    TerminalUtils.write("CREACIÓ PERSONATGE", COLOR.menuTitle);
    TerminalUtils.log("      ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("1.  Paladí Humà", COLOR.humanPaladin);
    TerminalUtils.log("             ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("2.  Mag Elf", COLOR.elfWizzard);
    TerminalUtils.log("                 ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("3.  Guerrer Nan", COLOR.dwarfWarrior);
    TerminalUtils.log("             ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("4.  Arquer Mitjà", COLOR.regularArcher);
    TerminalUtils.log("            ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("0.  Enrere", COLOR.menuOption);
    TerminalUtils.log("                  ║", COLOR.menuBorder);

    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);

    let option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));

    while (!["0", "1", "2", "3", "4"].includes(option)) {
        TerminalUtils.log("Opció no vàlida. Torna a intentar-ho.", COLOR.defeat);
        option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));
    }

    return option;
}

/**
 * @param {String} statsFile Ruta de l'arxiu CSV de partides
 * @description Mostra les últimes 10 partides del personatge actual llegint el CSV
 */
function showStadistics(statsFile) {
    if (!fs.existsSync(statsFile)) {

        console.log();
        TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("No hi ha partides registrades.", COLOR.defeat);
        TerminalUtils.log("  ║", COLOR.menuBorder);
        TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
        return;
    }

    let buffer = fs.readFileSync(statsFile);
    let lines = buffer.toString().split(/\r?\n/);
    let validLines = lines.slice(1).filter(line => line.trim());

    if (validLines.length === 0) {

        console.log();
        TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Encara no has jugat cap partida.", COLOR.defeat);
        TerminalUtils.log(" ║", COLOR.menuBorder);
        TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
        return;
    }

    let max = 10;
    let counter = 0;

    while (counter < validLines.length && counter < max) {

        let fields = validLines[counter].split(";");
        let game = {
            date: fields[0],
            timePlayed: fields[1],
            enemy: fields[2],
            victoryDefeat: fields[3],
            hp: fields[4],
            enemyHp: fields[5],
            totalDamage: fields[6],
            damageReceived: fields[7],
            totalHealing: fields[8]
        };

        TerminalUtils.log("Partida " + (counter + 1) + ":", COLOR.menuTitle);
        TerminalUtils.write("  Data:        ", COLOR.menuTitle);
        TerminalUtils.log(game.date, COLOR.menuOption);

        TerminalUtils.write("  Temps:       ", COLOR.menuTitle);
        TerminalUtils.log(game.timePlayed + " segons", COLOR.menuOption);

        TerminalUtils.write("  Enemic:      ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.enemy, COLOR.enemyName));

        TerminalUtils.write("  Resultat:    ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.victoryDefeat, game.victoryDefeat === "Victoria" ? COLOR.victory : COLOR.defeat));

        TerminalUtils.write("  HP final:    ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.hp, COLOR.hpCharacter));

        TerminalUtils.write("  HP enemic:   ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.enemyHp, COLOR.hpEnemy));

        TerminalUtils.write("  Dany causat: ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.totalDamage, COLOR.damageDealt));

        TerminalUtils.write("  Dany rebut:  ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.damageReceived, COLOR.damageRecv));

        TerminalUtils.write("  Curació:     ", COLOR.menuTitle);
        TerminalUtils.log(TerminalUtils.color(game.totalHealing, COLOR.healing));

        counter++;

        if (counter < validLines.length && counter < max) {
            console.log();
            TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);
            prompt(TerminalUtils.color("  ENTER per a la següent partida...", COLOR.menuOption));
            TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);
        }
    }
    console.log();
    prompt(TerminalUtils.color("  ENTER per tornar al menú...  ", COLOR.menuOption));
}

/**
 * @param {String} totalStatsFile Ruta de l'arxiu CSV de estadístiques totals
 * @description Mostra les estadístiques totals del personatge actual llegint el CSV
 */
function showTotalStadistics(totalStatsFile) {
    if (!fs.existsSync(totalStatsFile)) {

        console.log();
        TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
        TerminalUtils.write("║    ", COLOR.menuBorder);
        TerminalUtils.write("No hi ha estadístiques.", COLOR.defeat);
        TerminalUtils.log("    ║", COLOR.menuBorder);
        TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
        return;
    }

    let buffer = fs.readFileSync(totalStatsFile);
    let lines = buffer.toString().split(/\r?\n/);

    if (lines.length < 2 || !lines[1].trim()) {

        console.log();
        TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
        TerminalUtils.write("║  ", COLOR.menuBorder);
        TerminalUtils.write("Encara no hi ha estadístiques.", COLOR.defeat);
        TerminalUtils.log("  ║", COLOR.menuBorder);
        TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);
        return;
    }

    let fields = lines[1].split(";");
    let stats = {
        totalGames: fields[0],
        percVictories: fields[1],
        totalTimePlayed: fields[2],
        totalDamage: fields[3],
        avgDamage: fields[4]
    };

    console.log();
    TerminalUtils.log("ESTADÍSTIQUES TOTALS", COLOR.menuTitle);
    TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);

    TerminalUtils.write("  Partides totals:   ", COLOR.menuTitle);
    TerminalUtils.log(TerminalUtils.color(stats.totalGames, COLOR.menuOption));

    TerminalUtils.write("  % Victòries:       ", COLOR.menuTitle);
    TerminalUtils.log(TerminalUtils.color(stats.percVictories + "%", COLOR.victory));

    TerminalUtils.write("  Temps total:       ", COLOR.menuTitle);
    TerminalUtils.log(TerminalUtils.color(stats.totalTimePlayed + " segons", COLOR.menuOption));

    TerminalUtils.write("  Dany total:        ", COLOR.menuTitle);
    TerminalUtils.log(TerminalUtils.color(stats.totalDamage, COLOR.damageDealt));

    TerminalUtils.write("  Dany mitjà:        ", COLOR.menuTitle);
    TerminalUtils.log(TerminalUtils.color(stats.avgDamage, COLOR.damageDealt));

    TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);
    console.log();
    prompt(TerminalUtils.color("  ENTER per tornar al menú...  ", COLOR.menuOption));
}

/**
 * @returns {String} L'opció escollida per l'usuari
 * @description Mostra el menú d'estadístiques amb les opcions de veure
 * les últimes partides, les estadístiques totals o les partides per personatge
 */
function showStadisticsMenu() {
    console.log();
    TerminalUtils.log("╔══════════════════════════════╗", COLOR.menuBorder);
    TerminalUtils.write("║      ", COLOR.menuBorder);
    TerminalUtils.write("MENÚ ESTADÍSTIQUES", COLOR.menuTitle);
    TerminalUtils.log("      ║", COLOR.menuBorder);
    TerminalUtils.log("╠══════════════════════════════╣", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("1.  Últimes 10 partides", COLOR.menuOption);
    TerminalUtils.log("     ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("2.  Estadístiques totals", COLOR.menuOption);
    TerminalUtils.log("    ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("3.  Partides per personatge", COLOR.menuOption);
    TerminalUtils.log("  ║", COLOR.menuBorder);

    TerminalUtils.write("║  ", COLOR.menuBorder);
    TerminalUtils.write("0.  Enrere", COLOR.menuOption);
    TerminalUtils.log("                  ║", COLOR.menuBorder);

    TerminalUtils.log("╚══════════════════════════════╝", COLOR.menuBorder);

    let option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));

    while (!["0", "1", "2", "3"].includes(option)) {
        TerminalUtils.log("Opció no vàlida. Torna a intentar-ho.", COLOR.defeat);
        option = prompt(TerminalUtils.color("══> ", COLOR.menuBorder));
    }

    return option;
}

/**
 * @description Mostra el nombre de partides jugades amb cada personatge
 * llegint el camp total_games de cada arxiu CSV de totals
 */
function showGamesPerCharacter() {
    const characterTypes = ["HumanPaladin", "ElfWizzard", "DwarfWarrior", "RegularArcher"];
    const characterColors = {
        HumanPaladin:  COLOR.humanPaladin,
        ElfWizzard:    COLOR.elfWizzard,
        DwarfWarrior:  COLOR.dwarfWarrior,
        RegularArcher: COLOR.regularArcher
    };
    const characterNames = {
        HumanPaladin:  "Paladí Humà",
        ElfWizzard:    "Mag Elf",
        DwarfWarrior:  "Guerrer Nan",
        RegularArcher: "Arquer Mitjà"
    };

    TerminalUtils.log("PARTIDES PER PERSONATGE", COLOR.menuTitle);
    TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);

    for (let i = 0; i < characterTypes.length; i++) {
        let characterType = characterTypes[i];
        let totalPath = "./stadistics/" + characterType + "/total" + characterType + ".csv";

        let games = "0"; // per defecte si no hi ha arxiu

        if (fs.existsSync(totalPath)) {
            let buffer  = fs.readFileSync(totalPath);
            let lines   = buffer.toString().split(/\r?\n/);
            if (lines.length >= 2 && lines[1].trim()) {
                games = lines[1].split(";")[0]; // total_games és el primer camp
            }
        }

        TerminalUtils.write("  " + characterNames[characterType] + ": ", characterColors[characterType]);
        TerminalUtils.log(TerminalUtils.color(games + " partides", COLOR.menuOption));
    }

    TerminalUtils.log("──────────────────────────────", COLOR.menuBorder);
    prompt(TerminalUtils.color("  ENTER per tornar al menú...  ", COLOR.menuOption));
}

module.exports = {
    menu,
    showCharacterMenu,
    showStadisticsMenu,
    showStadistics,
    showTotalStadistics,
    showGamesPerCharacter
};