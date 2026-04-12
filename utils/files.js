const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const fs = require("fs");

/**
 * @param {String} characterType Tipus de personatge (e.g. "HumanPaladin", "ElfWizzard")
 * @description Comprova si existeixen els directoris i arxius CSV del personatge
 * i els crea si no existeixen
 */
function checkDirectory(characterType) {
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);
    let pathGame =  "./stadistics/" + characterType + "/" + lowerCharacterType + ".csv";
    let pathTotal = "./stadistics/" + characterType + "/total" + characterType + ".csv";

    if (!fs.existsSync("./stadistics")) {
        fs.mkdirSync("./stadistics"); // crea el directori principal
    }

    if (!fs.existsSync("./stadistics/" + characterType)) {
        fs.mkdirSync("./stadistics/" + characterType); // crea el directori del personatge
    }

    if (!fs.existsSync(pathGame)) {
        fs.writeFileSync(pathGame, HEADERS.games); // crea el CSV amb la capçalera
    }

    if (!fs.existsSync(pathTotal)) {
        fs.writeFileSync(pathTotal, HEADERS.totals); // crea el CSV amb la capçalera
    }
}



const HEADERS = {
    games: "date;time_played;enemy;victory_defeat;final_hp;final_enemy_hp",
    totals: "total_games;total_victories;total_defeats;total_time_played"
}

function getPath(characterType) {
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);
    let pathGame = "./stadistics/" + characterType + "/" + lowerCharacterType + ".csv";
    let pathTotal = "./stadistics/" + characterType + "/" + "total" + characterType + ".csv";

    return [pathGame, pathTotal]
}


/**
 * @param {string} date - La data de la partida
 * @param {string} timePlayed - El temps que ha durat la partida
 * @param {string} enemy - El tipus d'enemig al que s'ha enfrontat el jugador
 * @param {boolean} victoryDefeat - Indica si el jugador ha guanyat o perdut la partida
 * @param {number} finalHP - La vida del jugador
 * @param {number} finalEnemyHP - La vida de l'enemig
 * @param {number} totalDamage - El dany total causat pel jugador
 * @param {number} damageReceived - El dany total rebut pel jugador
 * @param {number} maxHealing - La curacio total rebuda pel jugador
 * @param {string} paths - El path dels arxius .csv on es guardaran les estadistiques
    * @description Guarda les estadístiques de la partida en un fitxer de text
 */
function saveData(date, timePlayed, enemy, victoryDefeat, finalHP, finalEnemyHP, totalDamage, damageReceived, maxHealing, paths) {
    let pathGame = paths[0];
    let pathTotal = paths[1];

    let buffer = fs.readFileSync(pathGame);
    let content = buffer.toString().split(/\r?\n/);
    let head = content.shift();
    content = content.join("\n");

    let data = [date, timePlayed, enemy, victoryDefeat, finalHP, finalEnemyHP, totalDamage, damageReceived, maxHealing]
    data = data.join(";");

    let newGameFile = head + "\n" + gameData + "\n" + content;

    fs.writeFileSync(pathGame, newGameFile)

}

/**
 * @param {String} characterType Tipus de personatge (e.g. "HumanPaladin", "ElfWizzard")
 * @returns {Array} Array amb les estadístiques totals del personatge:
 * - {Number} [0] totalGames      - Nombre total de partides jugades
 * - {Number} [1] percVictories   - Percentatge de victòries sobre el total de partides
 * - {Number} [2] totalTime       - Temps total jugat en segons
 * - {Number} [3] totalDamage     - Dany total causat en totes les partides
 * - {Number} [4] avgDamage       - Dany mitjà per partida
 * - {String} [5] totalPath       - Ruta de l'arxiu CSV de estadístiques totals
 * @description Llegeix el CSV de partides del personatge i calcula les estadístiques
 * totals: nombre de partides, percentatge de victòries, temps total jugat,
 * dany total i dany mitjà per partida
 */
function totalCharactersStadistics(characterType) {

    let totalGames;
    let totalVictories = 0;
    let totalTime = 0;
    let totalDamage = 0;

    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);
    let path = "./stadistics/" + characterType + "/" + lowerCharacterType + ".csv";
    let totalPath = "./stadistics/" + characterType + "/total" + characterType + ".csv";
    let buffer = fs.readFileSync(path);
    let content = buffer.toString().split(/\r?\n/);
    let header = content.shift();

    totalGames = content.length;

    characterData = content.map(line => line.split(";"));

    for (let i = 0; i < characterData.length; i++) {
        for (let j = 0; j < characterData[i].length; j++) {
            if (j === 1) {
                let time = characterData[i][j].split(":");
                let timeInSeconds = Number(time[0]) * 60 + Number(time[1]);
                totalTime += timeInSeconds;
            } else if (j === 3) {
                if (characterData[i][j] === "Victory") totalVictories++;
            } else if (j === 6) {
                totalDamage += Number(characterData[i][j]);
            }
        }
    }

    let percVictories = Math.round((totalVictories / totalGames) * 100);
    let avgDamage = totalDamage / totalGames;

    return [
        totalGames,
        percVictories,
        totalTime,
        totalDamage,
        avgDamage,
        totalPath
    ];
}

/**
 * @param {Array} stadistics Array amb les estadístiques totals retornat per totalCharactersStadistics():
 * - {Number} [0] totalGames      - Nombre total de partides jugades
 * - {Number} [1] percVictories   - Percentatge de victòries
 * - {Number} [2] totalTime       - Temps total jugat en segons
 * - {Number} [3] totalDamage     - Dany total causat
 * - {Number} [4] avgDamage       - Dany mitjà per partida
 * - {String} [5] totalPath       - Ruta de l'arxiu CSV de estadístiques totals
 * @description Guarda les estadístiques totals del personatge al CSV corresponent,
 * mantenint la capçalera original i sobreescrivint les dades anteriors
 */
function saveTotalCharacterStadistics(stadistics) {
    let data = stadistics;
    let buffer = fs.readFileSync(data[5]);
    let content = buffer.toString().split(/\r?\n/);
    let header = content.shift();
    let total = data.join(";");
    fs.writeFileSync(data[5], header + "\n" + total);
}


module.exports = {
    checkDirectory,
    getPath,
    saveData,
    totalCharactersStadistics,
    saveTotalCharacterStadistics
};