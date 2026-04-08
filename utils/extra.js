const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");


let iniciPartida;
function començarPartida() {
    let iniciPartida = new Date();
    console.log("Partida iniciada en:", iniciPartida);
}
function acabarPartida(){
    let fiPartida = new Date();
    let duracio = fiPartida - iniciPartida;
    let segons = duracio / 1000;
    console.log("Partida acabada en" + fiPartida);
    console-log("Duració" + segons + "segons");
}