// src/armor.ts

export class Armor {
  // Classe représentant une armure pour un personnage
  // Elle permet de réduire les dégâts reçus lors d'une attaque

  constructor(public defense: number) {
    // Le constructeur prend une valeur de défense
    // 'defense' représente la quantité de dégâts que l'armure peut bloquer
  }

  reduceDamage(damage: number): number {
    // Méthode pour réduire les dégâts reçus
    // Paramètre 'damage' : dégâts initiaux infligés par l'attaque

    const reduced = damage - this.defense;
    // On soustrait la valeur de défense de l'armure

    return Math.max(reduced, 0);
    // On retourne au minimum 0 pour éviter les dégâts négatifs
  }
}
