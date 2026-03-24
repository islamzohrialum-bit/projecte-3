const { Character } = require("./Character");

class HumanPaladin extends Character {
    /**
     * Constructor de la classe HumanPaladin, que hereta de Character i estableix els atributs específics d'aquesta classe
     */
    constructor() {
        super("Paladí Humà", 75, 25, 10);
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
        console.log("S'ha curat " + healing + " de hp!");
        if (!avoided) {
            enemy.receiveDamage(damage);
            console.log("Ha causat " + damage + " de dany!");
            return [damage, healing, 0];
        } else {
            console.log("Ha evitat l'atac!");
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
        console.log("S'ha causat " + ownDamage + " de dany a si mateix!");
        if (!avoided) {
            enemy.receiveDamage(enemyDamage);
            console.log("Ha causat " + enemyDamage + " de dany!");
            return [enemyDamage, 0, ownDamage];
        } else {
            console.log("Ha evitat l'atac!");
            return [0, 0, ownDamage];
        }
    }
}

module.exports.HumanPaladin = HumanPaladin