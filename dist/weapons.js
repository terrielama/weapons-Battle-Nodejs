"use strict";
// Mode strict JS

Object.defineProperty(exports, "__esModule", { value: true });
// Indique que ce fichier est un module

exports.Excalibur = exports.Sword = exports.Gun = exports.Weapon = void 0;
// Prépare les exports de Weapon, Gun, Sword, Excalibur

class Weapon {
  // Classe de base pour toutes les armes

  constructor(name, height, width, weight, price) {
    this.name = name; // Nom de l’arme
    this.height = height; // Hauteur
    this.width = width; // Largeur
    this.weight = weight; // Poids
    this.price = price; // Prix
  }
}
exports.Weapon = Weapon;

// ---------- Gun ----------
class Gun extends Weapon {
  constructor(name, height, width, weight, price, bullets) {
    super(name, height, width, weight, price);
    // Appel du constructeur parent (Weapon)
    this.bullets = bullets;
    // Nombre de balles
  }

  duration() {
    // Calcule une durée d’utilisation de l’arme
    const val = (this.price / this.weight) * this.damage();
    return Math.max(val, 1);
    // Retourne au minimum 1
  }

  damage() {
    // Calcule les dégâts infligés par l’arme
    const denom = this.height * this.width || 1;
    // Denominateur (évite division par zéro)

    return Math.max(this.weight / denom + this.bonus(), 1);
    // Dégâts = poids / (taille) + bonus
  }

  bonus() {
    // Bonus spécifique aux armes à feu
    // avoid modulo by zero
    const mod = this.weight % (this.bullets || 1) || 1;
    // Reste de la division du poids par le nombre de balles (évite 0)

    return (this.bullets * this.weight) / mod;
    // Bonus proportionnel au poids et au nombre de balles
  }
}
exports.Gun = Gun;

// ---------- Sword ----------
class Sword extends Weapon {
  constructor(name, height, width, weight, price, legendary, year) {
    super(name, height, width, weight, price);
    this.legendary = legendary;
    // true si arme légendaire
    this.year = year;
    // Année de fabrication
  }

  duration() {
    // Durée de l’arme (lié à son âge et prix)
    const val = (this.weight * this.year) / (this.price || 1);
    return Math.max(val, 1);
  }

  damage() {
    // Calcule les dégâts d’une épée
    const raw = this.weight * this.height * this.width + this.bonus();
    // Puissance brute = poids × dimensions + bonus

    let dmg = raw / (this.year || 1);
    // Dégâts divisés par l’année (arme plus ancienne → dégâts moindres)

    if (!this.legendary || this.duration() < 10) {
      dmg *= 0.9; // réduction 10% si non légendaire ou faible durée
    }

    return Math.max(dmg, 1);
    // Minimum 1 dégât
  }

  bonus() {
    // Bonus spécial pour épée légendaire
    return this.legendary ? this.weight / (this.year || 1) : 0;
  }
}
exports.Sword = Sword;

// ---------- Excalibur (Legendary Sword) ----------
class Excalibur extends Sword {
  constructor(name, height, width, weight, price, year) {
    // Excalibur est toujours légendaire (true)
    super(name, height, width, weight, price, true, year);
  }

  bonus() {
    // Augmente le bonus de 30% par rapport à une Sword classique
    return (this.weight / (this.year || 1)) * 1.3;
  }
}
exports.Excalibur = Excalibur;
