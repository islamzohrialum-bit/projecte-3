const prompt = require("prompt-sync")({ sigint: true });
const { RegularArcher,
    DwarfWarrior,
    ElfWizzard,
    HumanPaladin } = require("../class");
const fs = require("fs");

function directory() {
    if (fs.existsSync("./Estadistiques")) {
    } else {
        fs.mkdirSync("./Estadistiques")
    }
}

module.exports = {
    directory
};