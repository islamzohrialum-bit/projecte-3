const prompt = require("prompt-sync")({ sigint: true });

function CrearPersonatge(){
    console.log("Crea el teu personatge: ");
    console.log("1. Paladí Humà");
    console.log("2. Mag Elf");
    console.log("3. Guerrer Nan");
    console.log("4. Arquer Mitjà");
    let opcio = prompt("Escull una opció");
    return opcio;
}

function Menu(){
    console.log("1. Crear nou personatge");
    console.log("2. Veure estadístiques");
    console.log("3. Lluitar");
    console.log("4. Sortir");
    let opcio = prompt("Escull una opció");
    return opcio;
}



CrearPersonatge();
switch(opcio){
    case 1:
        console.clear();
        console.log("Has creat Paladí Humà");
        Menu();
    case 2:
        console.clear();
        console.log("Has creat Mag Elf");
        Menu()
    case 3:
        console.clear();
        console.log("Has crear Guerrer Nan");
        Menu()
    case 4:
        console.clear();
        console.log("Has creat Arquer Mitjà");
        Menu();
}
Menu();
switch(opcio){
    case 1:
        console.clear();
        CrearPersonatge();
    case 2:
        console.clear();
        console.log("Té un total de " + Victories + "un total de derrotes de " + Derrotes);
    case 3:
        console.clear();
    case 4:
        console.clear();
        break
}