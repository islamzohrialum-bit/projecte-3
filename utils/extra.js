const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");




let iniciPartida;

function començarPartida() {
    iniciPartida = new Date();
}
function acabarPartida() {
    let fiPartida = new Date();
    let duracioMs = fiPartida - iniciPartida;
    let segonsTotals = parseInt(duracioMs / 1000); 
    let minuts = parseInt(segonsTotals / 60);
    let segons = segonsTotals % 60;
    return [ minuts, segons ];
}


