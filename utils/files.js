const fs = require("fs");

const HEADERS = {
    games:  "date;time_played;enemy;victory_defeat;final_hp;final_enemy_hp;total_damage;damage_received;total_healing",
    totals: "total_games;total_victories;total_defeats;total_time_played"
}

/**
 * @param {String} characterType Tipus de personatge (e.g. "HumanPaladin", "ElfWizzard")
 * @description Comprova si existeixen els directoris i arxius CSV del personatge
 * i els crea si no existeixen
 */
function checkDirectory(characterType) {
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);
    let pathGame  = "./stadistics/" + characterType + "/" + lowerCharacterType + ".csv";
    let pathTotal = "./stadistics/" + characterType + "/total" + characterType + ".csv";

    if (!fs.existsSync("./stadistics")) {
        fs.mkdirSync("./stadistics");
    }
    if (!fs.existsSync("./stadistics/" + characterType)) {
        fs.mkdirSync("./stadistics/" + characterType);
    }
    if (!fs.existsSync(pathGame)) {
        fs.writeFileSync(pathGame, HEADERS.games);
    }
    if (!fs.existsSync(pathTotal)) {
        fs.writeFileSync(pathTotal, HEADERS.totals);
    }
}

/**
 * @param {String} characterType Tipus de personatge (e.g. "HumanPaladin", "ElfWizzard")
 * @returns {Object} Objecte amb les rutes dels arxius CSV:
 * - {String} pathGame  - Ruta de l'arxiu CSV de partides
 * - {String} pathTotal - Ruta de l'arxiu CSV de estadístiques totals
 * @description Retorna les rutes dels arxius CSV del personatge
 */
function getPath(characterType) {
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);
    return {
        pathGame:  "./stadistics/" + characterType + "/" + lowerCharacterType + ".csv",
        pathTotal: "./stadistics/" + characterType + "/total" + characterType + ".csv"
    };
}

/**
 * @param {String} date Data de la partida
 * @param {String} timePlayed Temps que ha durat la partida en format MM:SS
 * @param {String} enemy Tipus d'enemic al que s'ha enfrontat el jugador
 * @param {String} victoryDefeat Indica si el jugador ha guanyat o perdut
 * @param {Number} finalHP Vida final del jugador
 * @param {Number} finalEnemyHP Vida final de l'enemic
 * @param {Number} totalDamage Dany total causat pel jugador
 * @param {Number} damageReceived Dany total rebut pel jugador
 * @param {Number} totalHealing Curació total rebuda pel jugador
 * @param {Object} paths Objecte amb les rutes dels arxius CSV retornat per getPath()
 * @description Guarda les estadístiques de la partida al CSV corresponent,
 * afegint la nova partida al principi del fitxer
 */
function saveData(date, timePlayed, enemy, victoryDefeat, finalHP, finalEnemyHP, totalDamage, damageReceived, totalHealing, paths) {
    let buffer  = fs.readFileSync(paths.pathGame);
    let content = buffer.toString().split(/\r?\n/);
    let header  = content.shift();

    content = content.filter(line => line.trim()).join("\n");

    let gameData = [date, timePlayed, enemy, victoryDefeat, finalHP, finalEnemyHP, totalDamage, damageReceived, totalHealing].join(";");

    let newGameFile = content.length > 0
        ? header + "\n" + gameData + "\n" + content
        : header + "\n" + gameData;

    fs.writeFileSync(paths.pathGame, newGameFile); 
}

/**
 * @returns {Number} El temps actual en mil·lisegons
 * @description Inicia el cronòmetre i retorna el temps actual
 */
function startTimer() {
    return Date.now();
}

/**
 * @param {Number} startTime El temps d'inici del cronòmetre retornat per startTimer()
 * @returns {String} El temps transcorregut en format MM:SS
 * @description Calcula el temps transcorregut des de l'inici del cronòmetre
 */
function stopTimer(startTime) {
    let elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
    let minutes = Math.floor(elapsedSeconds / 60).toString().padStart(2, "0");
    let seconds = (elapsedSeconds % 60).toString().padStart(2, "0");
    return minutes + ":" + seconds;
}

/**
 * @param {String} characterType Tipus de personatge (e.g. "HumanPaladin", "ElfWizzard")
 * @returns {Array} Array amb les estadístiques totals del personatge:
 * - {Number} [0] totalGames    - Nombre total de partides jugades
 * - {Number} [1] percVictories - Percentatge de victòries sobre el total de partides
 * - {Number} [2] totalTime     - Temps total jugat en segons
 * - {Number} [3] totalDamage   - Dany total causat en totes les partides
 * - {Number} [4] avgDamage     - Dany mitjà per partida
 * - {String} [5] pathTotal     - Ruta de l'arxiu CSV de estadístiques totals
 * @description Llegeix el CSV de partides del personatge i calcula les estadístiques totals
 */
function totalCharactersStadistics(characterType) {
    let totalVictories = 0;
    let totalTime      = 0;
    let totalDamage    = 0;

    let paths   = getPath(characterType);
    let buffer  = fs.readFileSync(paths.pathGame);
    let content = buffer.toString().split(/\r?\n/);
    content.shift();

    let validLines    = content.filter(line => line.trim());
    let totalGames    = validLines.length;
    let characterData = validLines.map(line => line.split(";"));

    for (let i = 0; i < characterData.length; i++) {
        let time   = characterData[i][1].split(":");
        totalTime += Number(time[0]) * 60 + Number(time[1]);

        if (characterData[i][3] === "Victoria") totalVictories++;

        totalDamage += Number(characterData[i][6]);
    }

    let percVictories = Math.round((totalVictories / totalGames) * 100);
    let avgDamage     = Math.round(totalDamage / totalGames);

    return [totalGames, percVictories, totalTime, totalDamage, avgDamage, paths.pathTotal];
}

/**
 * @param {Array} stadistics Array amb les estadístiques totals retornat per totalCharactersStadistics():
 * - {Number} [0] totalGames    - Nombre total de partides jugades
 * - {Number} [1] percVictories - Percentatge de victòries
 * - {Number} [2] totalTime     - Temps total jugat en segons
 * - {Number} [3] totalDamage   - Dany total causat
 * - {Number} [4] avgDamage     - Dany mitjà per partida
 * - {String} [5] pathTotal     - Ruta de l'arxiu CSV de estadístiques totals
 * @description Guarda les estadístiques totals del personatge al CSV corresponent,
 * mantenint la capçalera original i sobreescrivint les dades anteriors
 */
function saveTotalCharacterStadistics(stadistics) {
    let pathTotal = stadistics[5];
    let buffer    = fs.readFileSync(pathTotal);
    let content   = buffer.toString().split(/\r?\n/);
    let header    = content.shift();
    let total     = stadistics.slice(0, 5).join(";"); 

    fs.writeFileSync(pathTotal, header + "\n" + total);
}

module.exports = {
    checkDirectory,
    getPath,
    saveData,
    totalCharactersStadistics,
    saveTotalCharacterStadistics
};