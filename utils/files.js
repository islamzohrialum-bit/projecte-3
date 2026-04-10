const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const fs = require("fs");

/**
 * @description Comprova si existeix el directori "Estadistiques" i el crea si no existeix
 */
function checkDirectory(characterType) {
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1);

    if (fs.existsSync("./stadistics")) {
    } else {
        fs.mkdirSync("./stadistics")
    }

    if (fs.existsSync("./stadistics/" + characterType + "/" + lowerCharacterType + ".csv")){   
    } else {
        fs.mkdirSync("./stadistics/" + characterType + "/" + lowerCharacterType + ".csv")} 
    
    if (fs.existsSync("./stadistics/" + characterType + "/" + "total" + characterType + ".csv")){   
    } else {
        fs.mkdirSync("./stadistics/" + characterType + "/" + "total" + characterType + ".csv")} 
  
    }



const HEADERS = {
    games: "date;time_played;enemy;victory_defeat;final_hp;final_enemy_hp",
    totals: "total_games;total_victories;total_defeats;total_time_played"
}

function getPath(characterType){
    let lowerCharacterType = characterType[0].toLowerCase() + characterType.slice(1); 
    let pathGame ="./stadistics/" + characterType + "/" + lowerCharacterType + ".csv";    
    let pathTotal ="./stadistics/" + characterType + "/" + "total" + characterType + ".csv";
    
    return [pathGame,pathTotal]
}


/**
 * @param {string} date - La data de la partida
 * @param {string} time_played - El temps que ha durat la partida
 * @param {string} enemy - El tipus d'enemig al que s'ha enfrontat el jugador
 * @param {boolean} victory_defeat - Indica si el jugador ha guanyat o perdut la partida
 * @param {number} final_hp - La vida del jugador
 * @param {number} final_enemy_hp - La vida de l'enemig
 * @param {number} total_damage - El dany total causat pel jugador
 * @param {number} damage_received - El dany total rebut pel jugador
 * @param {number} max_healing - La curacio total rebuda pel jugador
 * @param {string} paths - El path dels arxius .csv on es guardaran les estadistiques
    * @description Guarda les estadístiques de la partida en un fitxer de text
 */
function saveData(date, time_played, enemy, victory_defeat, final_hp, final_enemy_hp, total_damage, damage_received, max_healing, paths) {
let pathGame = paths[0];
let pathTotal = paths[1];

let buffer = fs.readFileSync(pathGame);
let content = buffer.toString().split(/\r?\n/);
let head = content.shift();
content = content.join("\n");

let Data = [date, time_played, enemy, victory_defeat, final_hp, final_enemy_hp, total_damage, damage_received, max_healing]
Data = Data.join(";");


let newGameFile = head + "\n" + gameData + "\n" + content;

fs.writeFileSync(pathGame, newGameFile)

return "S'ha guardat correctament la partida";
}





module.exports = {
    checkDirectory,
    saveData
};