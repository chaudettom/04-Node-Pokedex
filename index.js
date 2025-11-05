/*
 * Fichier : index.js (Backend)
 * Le serveur API Pokédex le plus simple
 */

const express = require('express');
const fs = require('fs');
const app = express();

const POKEDEX_SRC = "./DATA/pokedex.json";
const PORT = 5001; 

let pokedexData = [];

// Chargement des données (version très simple)
try {
    const fileContent = fs.readFileSync(POKEDEX_SRC, 'utf8');
    pokedexData = JSON.parse(fileContent);
    console.log(`Pokedex chargé. ${pokedexData.length} Pokémon.`);
} catch (err) {
    console.error('Erreur: Impossible de charger les données. Vérifiez DATA/pokedex.json.');
    process.exit(1); 
}

// Autoriser le Frontend à appeler l'API (CORS)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});


// ***********************
// Les Routes API
// ***********************

// ROUTE 1: GET / (Tout afficher)
app.get('/', (req, res) => {
    // On renvoie juste le tableau complet
    res.json(pokedexData);
});

// ROUTE 2: GET /hasard (Aléatoire)
app.get('/hasard', (req, res) => {
    const randomIndex = Math.floor(Math.random() * pokedexData.length);
    res.json(pokedexData[randomIndex]);
});

// ROUTE 3: GET /pokemon/:id (Recherche par ID)
app.get('/pokemon/:id', (req, res) => {
    const idCherche = parseInt(req.params.id);
    
    // On utilise la méthode find() pour trouver le Pokémon
    const pokemonTrouve = pokedexData.find(p => p.id === idCherche);

    if (pokemonTrouve) {
        res.json(pokemonTrouve);
    } else {
        res.status(404).json({ error: 'Pokémon non trouvé' });
    }
});

// Lancement du serveur
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Serveur lancé sur http://127.0.0.1:${PORT}`);
});