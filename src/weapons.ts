export interface IWeapon {
  // Interface définissant le "contrat" que doivent respecter toutes les armes

  name: string; // Nom de l’arme
  height: number; // Hauteur de l’arme
  width: number; // Largeur de l’arme
  weight: number; // Poids de l’arme en grammes
  price: number; // Prix de l’arme

  duration(): number; // Méthode qui calcule la durée de vie de l’arme
  damage(): number; // Méthode qui calcule les dégâts infligés
  bonus(): number; // Méthode qui calcule un bonus spécifique à l’arme
}

export abstract class Weapon implements IWeapon {
  // Classe abstraite Weapon : sert de modèle pour toutes les armes
  // Elle implémente IWeapon et oblige les sous-classes à définir certaines méthodes

  constructor(
    public name: string, // Nom
    public height: number, // Hauteur
    public width: number, // Largeur
    public weight: number, // Poids
    public price: number // Prix
  ) {}

  abstract duration(): number; // Méthodes abstraites à implémenter par les sous-classes
  abstract damage(): number;
  abstract bonus(): number;
}


//------- Gun -------
export class Gun extends Weapon {
  constructor(
    name: string,
    height: number,
    width: number,
    weight: number,
    price: number,
    public bullets: number // Nombre de balles dans le chargeur
  ) {
    super(name, height, width, weight, price);
    // On appelle le constructeur de Weapon pour initialiser les propriétés communes
  }

  duration(): number {
    // Durée de vie = (prix / poids) * dégâts
    const val = (this.price / this.weight) * this.damage();
    return Math.max(val, 1); 
    // Retourne au minimum 1 (évite 0 ou valeur négative)
  }

  damage(): number {
    // Dégâts = (poids / (hauteur × largeur)) + bonus
    const denom = this.height * this.width || 1; 
    // Evite la division par zéro
    return Math.max(this.weight / denom + this.bonus(), 1);
  }

  bonus(): number {
    // Bonus spécial pour les armes à feu
    // (nombre de balles × poids) / (poids % balles)
    const mod = this.weight % (this.bullets || 1) || 1;
    // On évite le modulo par zéro
    return (this.bullets * this.weight) / mod;
  }
}

//------- Sword -------
export class Sword extends Weapon {
  constructor(
    name: string,
    height: number,
    width: number,
    weight: number,
    price: number,
    public legendary: boolean, // Indique si l’épée est légendaire
    public year: number        // Année de fabrication
  ) {
    super(name, height, width, weight, price);
  }

  duration(): number {
    // Durée de vie = (poids × année) / prix
    const val = (this.weight * this.year) / (this.price || 1);
    return Math.max(val, 1);
  }

  damage(): number {
    // Dégâts = (poids × hauteur × largeur) + bonus
    const raw = (this.weight * this.height * this.width) + this.bonus();

    let dmg = raw / (this.year || 1);
    // On divise par l’année (plus l’arme est ancienne, moins elle est puissante)

    if (!this.legendary || this.duration() < 10) {
      dmg *= 0.9; // Réduction de 10% si non légendaire ou durée < 10
    }

    return Math.max(dmg, 1);
  }

  bonus(): number {
    // Si l’épée est légendaire → bonus = poids / année
    // Sinon → pas de bonus
    return this.legendary ? this.weight / (this.year || 1) : 0;
  }
}


//------- Excalibur (Legendary Sword) -------
export class Excalibur extends Sword {
  constructor(
    name: string,
    height: number,
    width: number,
    weight: number,
    price: number,
    year: number
  ) {
    // Excalibur est toujours légendaire → true
    super(name, height, width, weight, price, true, year);
  }

  bonus(): number {
    // Bonus = (poids / année) * 1.3
    // → Augmenté de 30% par rapport à une Sword légendaire classique
    return (this.weight / (this.year || 1)) * 1.3;
  }
}

//------- Baton -------
export class Baton extends Weapon {
  constructor(
    name: string,
    height: number,
    width: number,
    weight: number,
    price: number
  ) {
    super(name, height, width, weight, price);
  }

  duration(): number {
    return Math.max((this.height * this.weight) / (this.price || 1), 1);
  }

  damage(): number {
    return Math.max((this.height / 2) + this.bonus(), 1);
  }

  bonus(): number {
    return this.height * 0.2; // bonus selon la taille du bâton
  }
}

//------- Flamethrower -------
export class Flamethrower extends Weapon {
  constructor(
    name: string,
    height: number,
    width: number,
    weight: number,
    price: number,
    public fuel: number // quantité de carburant restante
  ) {
    super(name, height, width, weight, price);
  }

  duration(): number {
    return Math.max((this.fuel * this.damage()) / (this.weight || 1), 1);
  }

  damage(): number {
    // dégâts proportionnels au carburant
    return Math.max((this.fuel * 2) + this.bonus(), 1);
  }

  bonus(): number {
    return this.fuel > 0 ? this.weight * 0.5 : 0; // bonus si encore du carburant
  }
}
