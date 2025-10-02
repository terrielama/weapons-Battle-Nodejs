"use strict";
// Active le mode strict JavaScript pour éviter certaines erreurs silencieuses

Object.defineProperty(exports, "__esModule", { value: true });
// Ajoute un indicateur "__esModule" pour signaler que ce fichier est un module

// src/index.ts
const weapons_1 = require("./weapons");
// Importation du module weapons (Gun, Sword, Excalibur, etc.)

const character_1 = require("./character");
// Importation du module character (classe Character)

//------- Création des armes -------

// Création d'une arme de type Gun avec nom, taille, poids, prix, balles
const Senriku = new weapons_1.Gun(
  "Senriku",
   90, 
   30, 
   4000, 
   1500, 
   30);

// Création d'une arme de type Sword (non légendaire)
const Enma = new weapons_1.Sword(
  "Enma", 
   100, 
   10, 
   1500, 
   2000, 
   false, 
   2020);


// Création d'une arme légendaire (héritée de Sword)
const excalibur = new weapons_1.Excalibur(
  "Excalibur",
  120,
  20,
  2000,
  5000,
  1200
);


//------- Création des personnages -------

const c1 = new character_1.Character("Arthur", excalibur);
// Personnage 1 : Arthur utilise l'épée magique légendaire du roi Arthur, Excalibur

const c2 = new character_1.Character("Van Augur", Senriku);
// Personnage 2 : Van Augur utilise un énorme fusil à lunette appelé Senriku

const c3 = new character_1.Character("Zoro", Enma);
// Personnage 3 : Zoro utilise le katana Enma

const characters = [c1, c2, c3];// Tableau contenant tous les personnages
console.log("=== Début du combat ===");// Message de début du combat
let round = 1;// Compteur de tours


// Combat : s'arrête dès que 50% des personnages n'ont plus de vie
while (characters.filter((c) => c.health > 0).length > characters.length / 2) {
  // On continue tant que plus de la moitié des persos sont encore vivants

  console.log(`\n--- Round ${round} ---`);
  // Affichage du numéro du round

  for (const attacker of characters) {
    // Chaque personnage attaque à tour de rôle

    if (attacker.health > 0) {
      // Vérifie que l’attaquant est encore en vie

      const targets = characters.filter((c) => c !== attacker && c.health > 0);
      // Liste des cibles possibles (vivantes et ≠ attaquant)

      if (targets.length === 0) break;
      // Si aucune cible, on sort de la boucle

      const target = targets[Math.floor(Math.random() * targets.length)];
      // Choisit une cible aléatoire parmi les survivants
      attacker.attack(target);// L’attaquant attaque la cible
    }
  }

  round++; // Passe au round suivant
 
  if (round > 200) {
    // safeguard to avoid infinite loops
    // Sécurité : arrête le combat si plus de 200 rounds pour éviter boucle infinie
    console.log("Safeguard : trop de rounds, arrêt du combat.");
    break;
  }
}

console.log("\n=== Fin du combat ==="); // Message de fin du combat


characters.forEach((c) => {
  console.log(`${c.name} - Vie restante: ${c.health.toFixed(2)}`);
  // Affiche la vie restante de chaque personnage (arrondie à 2 décimales)
});
