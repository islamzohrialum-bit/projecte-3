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
 * @param {String} option L'opció escollida al menú de personatge ("1", "2", "3", "4")
 * @returns {String} El tipus de personatge corresponent a l'opció
 * @description Converteix l'opció del menú de personatge al nom del tipus de personatge
 */
function getCharacterType(option) {
    switch (option) {
        case "1": return "HumanPaladin";
        case "2": return "ElfWizzard";
        case "3": return "DwarfWarrior";
        case "4": return "RegularArcher";
    }
}

module.exports = {
    startTimer,
    stopTimer,
    getCharacterType
};