import { Gun, Sword, Excalibur, Baton, Flamethrower } from "./weapons";
// Importation des classes d’armes disponibles (Gun, Sword, Excalibur)

import { Character } from "./character";
// Importation de la classe Character pour créer nos personnages

import { Armor } from "./armor";
// On importe la classe Armor pour le système de réduction des dégâts

// -------------- Création des armes -------------
// Création d’une arme à feu (Gun)
const Senriku = new Gun("Senriku", 90, 30, 4000, 1500, 30);
// Paramètres : nom, hauteur, largeur, poids, prix, nombre de balles

// Création d’une épée classique
const Enma = new Sword("Enma", 100, 10, 1500, 2000, false, 2020);
// Paramètres : nom, hauteur, largeur, poids, prix, légendaire?, année

// Création de l’épée légendaire Excalibur
const excalibur = new Excalibur("Excalibur", 120, 20, 2000, 5000, 1200);
// Paramètres : nom, hauteur, largeur, poids, prix, année (toujours légendaire)

// Création d’un bâton magique
const staff = new Baton("Bâton magique", 150, 5, 500, 800);

// Création d’un lance-flammes
const flamethrower = new Flamethrower(
  "Lance-flammes",
  100,
  50,
  8000,
  10000,
  50
);

// --- Création des armures ---
const armor1 = new Armor(500); // Armure pour Arthur
const armor2 = new Armor(300); // Armure pour Van Augur
const armor3 = new Armor(200); // Armure pour Zoro

// --- Création des personnages ---
const c1 = new Character("Arthur", excalibur, armor1);
// Personnage 1 : Arthur utilise l'épée magique légendaire du roi Arthur, Excalibur

const c2 = new Character("Van Augur", Senriku, armor2);
// Personnage 2 : Van Augur utilise un énorme fusil à lunette appelé Senriku

const c3 = new Character("Zoro", Enma, armor3);
// Personnage 3 : Zoro utilise le katana Enma

const characters = [c1, c2, c3];
// On regroupe tous les personnages dans un tableau

console.log("=== Début du combat ===");
// Affichage du message de début

let round = 1;
// Compteur de rounds (manches de combat)

// ----------- Simulation du combat ----------
// Continue tant que plus de la moitié des personnages ont encore de la vie
while (characters.filter((c) => c.health > 0).length > characters.length / 2) {
  console.log(`\n--- Round ${round} ---`); // Affiche le numéro du round

  for (const attacker of characters) {
    // Chaque personnage attaque à tour de rôle

    if (attacker.health > 0) {
      // Seuls les personnages vivants peuvent attaquer

      const targets = characters.filter((c) => c !== attacker && c.health > 0);
      // Sélectionne uniquement les cibles vivantes différentes de l’attaquant

      if (targets.length === 0) break;
      // Si aucune cible disponible, on arrête

      const target = targets[Math.floor(Math.random() * targets.length)];
      // Choisit une cible aléatoire parmi les survivants

      attacker.attack(target);
      // L’attaquant attaque la cible choisie
    }
  }

  round++;
  // Incrémente le round

  if (round > 200) {
    // safeguard to avoid infinite loops
    // Si jamais la partie dure trop longtemps, on arrête par sécurité
    console.log("Safeguard : trop de rounds, arrêt du combat.");
    break;
  }
}

console.log("\n=== Fin du combat ===");
// Message de fin de combat

characters.forEach((c) => {
  console.log(`${c.name} - Vie restante: ${c.health.toFixed(2)}`);
  // Affiche la vie restante de chaque personnage (arrondie à 2 décimales)
});
