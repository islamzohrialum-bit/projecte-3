const { Character } = require("./Character");

class ElfWizzard extends Character {
    /**
     * Constructor de la classe ElfWizzard, que hereta de Character i estableix els atributs específics d'aquesta classe
     */
    constructor() {
        super("ElfWizzard", "Mag Elf", 40, 45, 15);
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
            return [damage, 0, 0];
        } else {
            return [0, 0, 0];
        }
    }

    /**
 * @param {Character} enemy El personatge que rep el dany
 * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
 * @returns {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
 * @description Electrocuta l'enemic aplicant un 20% del poder del mag entre 3 i 6 cops
 */
    secondAbility(enemy, avoided) {
        let times = Math.floor(Math.random() * 4) + 3; // 3 a 6 cops
        let totalDamage = 0;
        let damage = this.atk * 0.20;
        if (!avoided) {
            for (let i = 0; i < times; i++) {
                enemy.receiveDamage(damage);
                totalDamage += damage;
            }
            return [totalDamage, 0, 0];
        } else {
            return [0, 0, 0];
        }
    }
}

module.exports.ElfWizzard = ElfWizzard
