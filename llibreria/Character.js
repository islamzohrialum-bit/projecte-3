class Character {
    type
    maxHp
    hp
    atk
    spd

    constructor(type, maxHp, atk, spd) {
        this.type = type;
        this.maxHp = maxHp;
        this.hp = maxHp;
        this.atk = atk;
        this.spd = spd;
    }

    receiveDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
    }

    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
    }

    firstAbility() {}

    secondAbility() {}
}

module.exports.Character = Character;