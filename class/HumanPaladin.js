const { Character } = require("./Character");

class HumanPaladin extends Character {
    /**
     * Constructor de la classe HumanPaladin, que hereta de Character i estableix els atributs específics d'aquesta classe
     */
    constructor() {
        super("HumanPaladin", "Paladí Humà", 75, 25, 10);
    }

    /**
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @return {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     * @description Procediment que fa que HumanPaladin reciveixi un 25% de la hp i enemy reciveixi un 70% de damage
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 0.70;
        let healing = this.atk * 0.25;
        this.heal(healing);
        if (!avoided) {
            enemy.receiveDamage(damage);
            return [damage, healing, 0];
        } else {
            return [0, healing, 0];
        }
    }

    /**
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @returns {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     * @description Procediment que fa que HumanPaladin reciveixi un 50% de damage i enemy reciveixi un 125% de damage
     */
    secondAbility(enemy, avoided) {
        let enemyDamage = this.atk * 1.25;
        let ownDamage = this.atk * 0.50;
        this.receiveDamage(ownDamage);
        if (!avoided) {
            enemy.receiveDamage(enemyDamage);
            return [enemyDamage, 0, ownDamage];
        } else {
            return [0, 0, ownDamage];
        }
    }
}

module.exports.HumanPaladin = HumanPaladin