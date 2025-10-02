"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Character = void 0;
class Character {
    constructor(name, weapon) {
        this.weapon = weapon;
        this.health = 25000;
        this.name = name;
        this.hitChance = Math.floor(Math.random() * 21) + 50; // 50..70
        // health minimum enforcement
        if (this.health < 0)
            this.health = 0;
    }
    protect(valeurAttaque) {
        // 55% of incoming attack value
        return valeurAttaque * 0.55;
    }
    attack(target) {
        if (this.health <= 0) {
            console.log(`${this.name} ne peut plus attaquer (hors combat).`);
            return;
        }
        const rand = Math.floor(Math.random() * 100);
        if (rand < this.hitChance) {
            const dmg = this.weapon.damage() * 1.13; // +13%
            const reduced = target.protect(dmg);
            let realDmg = dmg - reduced;
            realDmg = Math.max(realDmg, 0);
            target.health = Math.max(target.health - realDmg, 0);
            console.log(`${this.name} attaque ${target.name} et inflige ${realDmg.toFixed(2)} dégâts !`);
        }
        else {
            console.log(`${this.name} rate son attaque contre ${target.name} !`);
        }
    }
}
exports.Character = Character;
