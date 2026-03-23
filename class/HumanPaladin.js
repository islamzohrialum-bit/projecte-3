const { Character } = require("./Character");

class HumanPaladin extends Character {
    constructor() {
        super("Paladí Humà", 75, 25, 10);
    }

    /**
     * Procediment que fa que HumanPaladin recuperi un 25% de la hp
     * Procediment que fa que l'enemy reciveixi un 70% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     */
    firstAbility(enemy, avoided) {
        let damage = this.atk * 0.70;
        let healing = this.atk * 0.25;
        this.heal(healing);
        if (!avoided) {
            enemy.hp -= damage;
            return [damage, healing, 0];
        } else {
            return [0, healing, 0];
        }
    }

    /**
     * Procediment que fa que HumanPaladin reciveixi un 50% de damage
     * Procediment que fa que enemy reciveixi un 125% de damage
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @returns {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     */
    secondAbility(enemy, avoided) {
        let enemyDamage = this.atk * 1.25;
        let ownDamage = this.atk * 0.50;
        this.receiveDamage(ownDamage);
        if (!avoided) {
            enemy.hp -= enemyDamage;
            return [enemyDamage, 0, ownDamage];
        } else {
            return [0, 0, ownDamage];
        }
    }
}

module.exports.HumanPaladin = HumanPaladin