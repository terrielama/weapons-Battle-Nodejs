// src/character.ts

import { IWeapon } from "./weapons";
// On importe l'interface IWeapon pour définir le type de l’arme

import { Armor } from "./armor";
// On importe la classe Armor pour gérer la réduction des dégâts

export class Character {
  name: string; // Nom du personnage
  health: number = 25000; // Santé initiale
  hitChance: number; // Pourcentage de chance de toucher l’adversaire
  armor?: Armor; // Armure optionnelle

  constructor(
    name: string,
    public weapon: IWeapon,
    armor?: Armor
  ) {
    // Constructeur du personnage
    // Paramètres :
    // name : nom du personnage
    // weapon : arme équipée (implémente IWeapon)
    // armor : armure optionnelle
    this.name = name;
    this.hitChance = Math.floor(Math.random() * 21) + 50;
    // hitChance = valeur aléatoire entre 50 et 70
    this.armor = armor;

    if (this.health < 0) this.health = 0;
    // On s'assure que la vie initiale n'est pas négative
  }

  protect(valeurAttaque: number): number {
    // Méthode pour réduire la valeur des dégâts subis
    // valeurAttaque : dégâts initiaux de l’attaque
    let reduced = valeurAttaque * 0.55;
    // 55% des dégâts sont absorbés par la défense naturelle

    if (this.armor) {
      reduced += this.armor.defense;
      // Si l’armure existe, on ajoute sa valeur de défense
      console.log(
        `${this.name} est protégé par son armure de ${this.armor.defense} points !`
      );
      // Affiche combien de points l’armure a protégé
    }

    return reduced;
    // Retourne la valeur totale de réduction
  }

  attack(target: Character): void {
    // Méthode pour attaquer un autre personnage
    if (this.health <= 0) {
      console.log(`${this.name} ne peut plus attaquer (hors combat).`);
      return;
    }

    const rand = Math.floor(Math.random() * 100);
    // Valeur aléatoire pour déterminer si l’attaque touche

    if (rand < this.hitChance) {
      // L’attaque réussit
      const dmg = this.weapon.damage() * 1.13;
      // Dégâts avec bonus de 13%

      const reduced = target.protect(dmg);
      // Calcul des dégâts absorbés par la cible

      let realDmg = dmg - reduced;
      realDmg = Math.max(realDmg, 0);
      // On s’assure que les dégâts réels ne sont pas négatifs

      target.health = Math.max(target.health - realDmg, 0);
      // On réduit la vie de la cible

      console.log(
        `${this.name} attaque ${target.name} et inflige ${realDmg.toFixed(2)} dégâts !`
      );

      // Nouveau log : afficher combien il perd grâce à l’armure
      if (target.armor) {
        console.log(
          `Grâce à son armure, ${target.name} ne perd que ${realDmg.toFixed(2)} points de vie.`
        );
      }
    } else {
      // L’attaque rate
      console.log(`${this.name} rate son attaque contre ${target.name} !`);
    }
  }
}
