const { TerminalUtils } = require("TerminalUtils.js");

class HumanPaladin extends Character {
    #hp = 75
    atk = 25
    spd = 10

    get maxHp() {
        return 75;
    }

    get hp() {
        return this.#hp;
    }

    set hp(value) {
        this.#hp = Math.min(value, this.maxHp);
    }

    DivineAttack(enemy) {
        let damage = this.atk * 0.70;
        enemy.hp -= damage;

        let healing = this.atk * 0.25;
        this.hp += healing;
    }
}


