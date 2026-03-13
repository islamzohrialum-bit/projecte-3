function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function Menu() {
    console.clear();
    console.log("Carregant menú...");
    await sleep(1000);
    console.clear();

    console.log("🎮 MENÚ PRINCIPAL\n");
    console.log("1. Crear nou personatge");
    console.log("2. Veure estadístiques");
    console.log("3. Lluitar");
    console.log("4. Sortir");
}

Menu();