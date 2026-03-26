const { Character } = require("./Character");

class ElfWizzard extends Character {
    /**
     * Constructor de la classe ElfWizzard, que hereta de Character i estableix els atributs específics d'aquesta classe
     */
    constructor() {
        super("Mag Elf", 40, 45, 15);
    }


    /**
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @return {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     * @description Procediment que fa que enemy reciveixi un 100% de damage
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 1.00;
        if (!avoided) {
            enemy.receiveDamage(damage);
            console.log("Ha causat " + damage + " de dany!");
            return [damage, 0, 0];
        } else {
            console.log("Ha evitat l'atac!");
            return [0, 0, 0];
        }
    }

    /**
     * 
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @return {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     *  @description Procediment que fa que enemy reciveixi un 20% de damage
     */
    secondAbility(enemy, avoided) {
        let damage = this.atk * 0.20;
        if (!avoided) {
            enemy.receiveDamage(damage);
            console.log("Ha causat " + damage + " de dany!");
            return [damage, 0, 0];
        } else {
            console.log("Ha evitat l'atac!");
            return [0, 0, 0];
        }
    }
}

module.exports.ElfWizzard = ElfWizzard
