/*
 * Fichier : script.js (Frontend)
 * Logique de base pour appeler l'API
 */

const API_URL = 'http://127.0.0.1:5001';
const errorMessageDiv = document.getElementById('error-message');

function displayError(msg) {
    errorMessageDiv.textContent = `Erreur API: ${msg}`;
}

/**
 * Fonction générique pour interroger les routes.
 */
async function fetchApi(endpoint, resultElementId) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`);
        const resultDiv = document.getElementById(resultElementId);
        
        const data = await response.json();
        
        // Affichage simple du JSON, que ce soit une réponse ou une erreur 404
        resultDiv.textContent = JSON.stringify(data, null, 2);

        if (!response.ok) {
             resultDiv.textContent = `Erreur ${response.status}: ` + resultDiv.textContent;
        }

    } catch (error) {
        displayError(`Impossible de joindre le serveur. (${error.message})`);
        document.getElementById(resultElementId).textContent = 'Erreur réseau.';
    }
}

/**
 * Gère la recherche par ID ou par NOM.
 */
function fetchPokemonParam(type) {
    const inputElement = document.getElementById(`pokemon-${type}`);
    const param = inputElement.value;
    const resultElementId = `result-${type}`;
    const encodedParam = encodeURIComponent(param); 

    if (param) {
        fetchApi(`/pokemon/${encodedParam}`, resultElementId);
    }
}

/**
 * Affiche la liste complète (route /)
 */
async function loadPokedexList() {
    try {
        const response = await fetch(`${API_URL}/`);
        const data = await response.json();
        
        const listContainer = document.getElementById('pokedex-list');
        listContainer.innerHTML = ''; 

        if (Array.isArray(data)) {
            // Affiche juste la liste des noms
            data.slice(0, 808).forEach(pokemon => {
                const p = document.createElement('p');
                p.textContent = `#${pokemon.id} - ${pokemon.name.french}`;
                listContainer.appendChild(p);
            });
        }
    } catch (error) {
        displayError(`Impossible de charger la liste. (${error.message})`);
    }
}

window.onload = loadPokedexList;