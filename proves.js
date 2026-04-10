let array = [1, 2, 3, 4, 5];
let num = 10;

// function numeros(...valores) {
//     console.log(valores);
// }
// numeros(array);

console.log(num.length);
console.log(array.length);

function estadistiquesPersonatge(arrayCharacters) {
    let total_games = 0;
    let total_victories = 0;
    let total_time = 0;
    let total_damage = 0;

    for (let i = 0; i < arrayCharacters.length; i++) {

        if (arrayCharacters[i] === "total") continue;

        let buffer = fs.readFileSync("./personajes/" + arrayCharacters[i]);
        let contingut = buffer.toString().split(/\r?\n/);

        total_games += contingut.length;

        for (let j = 0; j < contingut.length; j++) {
            let dades = contingut[j].split(";");

            if (dades[0] == "win") total_victories++;

            total_time += Number(dades[1]);
            total_damage += Number(dades[2]);
        }
    }

    let percentatge_victories = total_victories / total_games;
    let avgDamage = total_damage / total_games;

    return {
        total_games,
        percentatge_victories,
        total_time,
        total_damage,
        avgDamage
    };
}

