const { Character } = require("./Character");



class DwarfWarrior extends Character {
    /**
     * Constructor de la classe DwarfWarrior, que hereta de Character i estableix els atributs específics d'aquesta classe
     */
    constructor() {
        super("DwarfWarrior", "Guerrer Nan", 90, 20, 5);
    }

    /**
     * @return {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     * @description Procediment que fa que DwarftWarrior recuperi un 150% de hp
     */
    firstAbility() {
        let healing = this.atk * 1.50;
        this.hp += healing;
        return [0, healing, 0];
    }
    /**
     * @param {Character} enemy El personatge que reciveix la penalitzacio de damage en el tant % especificat
     * @param {boolean} avoided Indica si l'enemy ha evitat l'atac
     * @return {Array} Un array amb els danys causats [dany_enemic, curació, dany_propi]
     * @description Procediment que fa que enemy reciveixi un 100% de damage
     */
    secondAbility(enemy, avoided) {
        let damage = this.atk * 1.00;
        if (!avoided) {
            enemy.receiveDamage(damage);
            return [damage, 0, 0];
        } else {
            return [0, 0, 0];
        }
    }
}

module.exports.DwarfWarrior = DwarfWarrior