class Character {
    type
    #MAXHP
    #hp
    atk
    spd

    /**
     * Getter i setter de hp, on el setter assegura que el valor de hp no superi el MAXHP ni sigui inferior a 0
     */
    get MAXHP() {
        return this.#MAXHP;
    }

    /**
     * Getter de hp per a accedir al valor actual de hp del personatge, i setter per a modificar el valor de hp assegurant que no superi el MAXHP ni sigui inferior a 0
     */
    get hp() {
        return this.#hp;
    }

    /**
     * Setter de hp per a modificar el valor de hp assegurant que no superi el MAXHP ni sigui inferior a 0
     */
    set hp(value) {
        this.#hp = Math.min(value, this.#MAXHP);
        this.#hp = Math.max(this.#hp, 0);
    }

    /**
     * @param {String} type Tipus de personatge
     * @param {Number} MAXHP Vida màxima del personatge
     * @param {Number} atk Atac del personatge
     * @param {Number} spd velocitat del personatge
     * @description Constructor de la classe Character, que estableix els atributs comuns a tots els personatges i assegura que el valor de hp comenci al MAXHP
     */
    constructor(fileType, type, MAXHP, atk, spd) {
        this.fileType = fileType;
        this.type = type;
        this.#MAXHP = MAXHP;
        this.#hp = MAXHP;
        this.atk = atk;
        this.spd = spd;
    }

    /**
     * @param {Number} amount Cuantitat de dany que reciveix
     * @description Procediment que fa que el personatge reciveixi dany, assegurant que el valor de hp no sigui inferior a 0
     */
    receiveDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
    }

    /**
     * @param {Number} amount Cuantitat de curació
     * @description Procediment que fa que el personatge es curi, assegurant que el valor de hp no superi el MAXHP
     */
    heal(amount) {
        this.hp = Math.min(this.#MAXHP, this.hp + amount);
    }

    firstAbility() {}

    secondAbility() {}
}

module.exports.Character = Character;
