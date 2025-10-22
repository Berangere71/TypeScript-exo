// Attend que la page HTML soit complètement chargée avant d'exécuter la fonction main
window.onload = main;

function main() {
  // === CONFIGURATION DU CANVAS ===
  // Définit les dimensions du canvas (zone de jeu)
  const CANVAS_WIDTH = 900;
  const CANVAS_HEIGHT = 500;
  
  // Récupère l'élément canvas du HTML
  const canvas = document.querySelector("canvas");
  // Obtient le contexte 2D pour pouvoir dessiner sur le canvas
  const context = canvas.getContext("2d");
  // Applique les dimensions au canvas
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;
  
  // === CHARGEMENT DES IMAGES ===
  // Récupère les images cachées dans le HTML pour les utiliser dans le jeu
  const alienImg: HTMLImageElement = document.querySelector("img.alien");
  const playerImg: HTMLImageElement = document.querySelector("img.player");
  const starImg: HTMLImageElement = document.querySelector("img.star");
  const earthImg: HTMLImageElement = document.querySelector("img.earth")
  
  
  // === GESTION DES MOUVEMENTS DU JOUEUR ===
  // Type personnalisé : le joueur peut aller à gauche (-1), à droite (1) ou rester immobile (0)
  type Direction = 0 | 1 | -1;
  let direction: Direction = 0; // Au départ, le joueur ne bouge pas
  
  // === POSITIONS INITIALES DES ALIENS ===
  // Crée 4 aliens avec des positions X aléatoires en haut de l'écran
  const alienPos1 = {
    x: Math.random() * 500, // Position X aléatoire entre 0 et 500
    y: 0 // Commence en haut de l'écran
  };
  const alienPos2 = {
    x: Math.random() * 500,
    y: 0
  };
  const alienPos3 = {
    x: Math.random() * 500,
    y: 0
  };
  const alienPos4 = {
    x: Math.random() * 500,
    y: 0
  };
  
  // === POSITION INITIALE DU JOUEUR ===
  const playerpos = {
    x: CANVAS_WIDTH / 2, // Centre horizontalement le joueur
    y: CANVAS_HEIGHT - playerImg.height - 10 // Place le joueur en bas avec une marge de 10px
  };
  
  // === BOUCLE DE JEU ===
  // setInterval exécute le code toutes les 10 millisecondes (100 fois par seconde)
  setInterval(() => {
    // --- EFFACEMENT DE L'ÉCRAN ---
    // Efface tout le canvas pour redessiner la frame suivante
    context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // --- DESSIN DU FOND ---
    // Remplit le canvas avec une couleur de fond noir (#141414)
    context.fillStyle = "#141414";
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // --- DESSIN DES ÉTOILES ---
    // Dessine 50 étoiles à des positions aléatoires pour créer un effet de ciel étoilé
    for (let i = 0; i < 50; i++) {
      context.drawImage(
        starImg, // Image de l'étoile
        Math.random() * CANVAS_WIDTH, // Position X aléatoire
        Math.random() * CANVAS_HEIGHT, // Position Y aléatoire
        starImg.width, // Largeur de l'image
        starImg.height // Hauteur de l'image
      );
    }
    
    // --- DESSIN DES ALIENS ---
    // Dessine chacun des 4 aliens à leur position actuelle
    context.drawImage(
      alienImg,
      alienPos1.x,
      alienPos1.y,
      alienImg.width,
      alienImg.height
    );
    context.drawImage(
      alienImg,
      alienPos2.x,
      alienPos2.y,
      alienImg.width,
      alienImg.height
    );
    context.drawImage(
      alienImg,
      alienPos3.x,
      alienPos3.y,
      alienImg.width,
      alienImg.height
    );
    context.drawImage(
      alienImg,
      alienPos4.x,
      alienPos4.y,
      alienImg.width,
      alienImg.height
    );
    
    // --- DÉPLACEMENT DES ALIENS ---
    // Fait descendre chaque alien de 1 pixel vers le bas
    alienPos1.y += 1;
    alienPos2.y += 1;
    alienPos3.y += 1;
    alienPos4.y += 1;
    
    // --- RÉINITIALISATION DES ALIENS ---
    // Si un alien sort de l'écran en bas, on le replace en haut avec une nouvelle position X
    if (alienPos1.y > CANVAS_HEIGHT) {
      alienPos1.y = 0; // Replace en haut
      alienPos1.x = Math.random() * (CANVAS_WIDTH - alienImg.width); // Nouvelle position X aléatoire
    }
    if (alienPos2.y > CANVAS_HEIGHT) {
      alienPos2.y = 0;
      alienPos2.x = Math.random() * (CANVAS_WIDTH - alienImg.width);
    }
    if (alienPos3.y > CANVAS_HEIGHT) {
      alienPos3.y = 0;
      alienPos3.x = Math.random() * (CANVAS_WIDTH - alienImg.width);
    }
    if (alienPos4.y > CANVAS_HEIGHT) {
      alienPos4.y = 0;
      alienPos4.x = Math.random() * (CANVAS_WIDTH - alienImg.width);
    }
    
    // --- DESSIN DU JOUEUR ---
    // Dessine le vaisseau du joueur à sa position actuelle
    context.drawImage(
      playerImg,
      playerpos.x,
      playerpos.y,
      playerImg.width,
      playerImg.height
    );
    
    // --- DÉPLACEMENT DU JOUEUR ---
    // Déplace le joueur horizontalement selon la direction
    // direction * 10 : -1 * 10 = -10 (gauche), 0 * 10 = 0 (immobile), 1 * 10 = 10 (droite)
    playerpos.x += direction * 10;
    
    // --- LIMITES DU JOUEUR ---
    // Empêche le joueur de sortir du bord gauche
    if (playerpos.x < 0) {
      playerpos.x = 0;
    }
    // Empêche le joueur de sortir du bord droit
    if (playerpos.x > CANVAS_WIDTH - playerImg.width) {
      playerpos.x = CANVAS_WIDTH - playerImg.width;
    }
  }, 30); // Intervalle de 10ms entre chaque frame
  
  // === GESTION DES TOUCHES ENFONCÉES ===
  // Écoute quand une touche du clavier est pressée
  document.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "d": // Touche D minuscule
      case "D": // Touche D majuscule
        direction = 1; // Déplace vers la droite
        break;
      case "q": // Touche Q minuscule
      case "Q": // Touche Q majuscule
        direction = -1; // Déplace vers la gauche
        break;
      default:
        break; // Ignore les autres touches
    }
  });
  
  // === GESTION DES TOUCHES RELÂCHÉES ===
  // Écoute quand une touche du clavier est relâchée
  document.addEventListener("keyup", (event) => {
    switch (event.key) {
      case "d":
      case "D":
      case "q":
      case "Q":
        direction = 0; // Arrête le mouvement quand on relâche Q ou D
        break;
      default:
        break;
    }
  });
}