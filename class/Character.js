class Character {
    type
    #MAXHP
    #hp
    atk
    spd

    get MAXHP() {
        return this.#MAXHP;
    }

    get hp() {
        return this.#hp;
    }

    set hp(value) {
        this.#hp = Math.min(value, this.#MAXHP);
        this.#hp = Math.max(this.#hp, 0);
    }

    constructor(type, MAXHP, atk, spd) {
        this.type = type;
        this.#MAXHP = MAXHP;
        this.#hp = MAXHP;
        this.atk = atk;
        this.spd = spd;
    }

    receiveDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
    }

    heal(amount) {
        this.hp = Math.min(this.#MAXHP, this.hp + amount);
    }

    firstAbility() {}

    secondAbility() {}
}

module.exports.Character = Character;
