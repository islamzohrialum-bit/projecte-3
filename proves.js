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
    let header = content.shift(); // Elimino la línea de encabezado y la guardo en una variable

    totalGames = content.length;

    characterData = content.map(line => line.split(";")); // Divido cada línea en un array de datos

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

function saveTotalCharacterStadistics(stadistics) {
    let data = stadistics;
    let buffer = fs.readFileSync(data[5]);
    let content = buffer.toString().split(/\r?\n/);
    let header = content.shift();
    let total = data.join(";");
    fs.writeFileSync(data[5], header + "\n" + total);
}

