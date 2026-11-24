//On récup l'id du film dans l'url sans le "?id="
const params = new URLSearchParams(window.location.search);
const filmId = params.get("id");

//On récup les éléments du fichier html
const filmPoster = document.getElementById("film-poster");
const filmTitle = document.getElementById("film-title");
const filmPlot = document.getElementById("film-plot");
const filmDetail = document.getElementById("film-details");
const filmGenre = document.getElementById("film-genre");
const filmActors = document.getElementById("film-actors");
const message = document.getElementById("message");


async function chargerFilm() {
    // Si on accède à la page sans passé par la recherche on affiche un message d'erreur.
    if(!filmId){
        message.textContent = `Aucun film sélectionné. Choisis un film depuis la recherche.`
        filmDetail.hidden = true;
        return;
    }
    try{
        // On construit l'URL avec l'ID du film + la clé API et on demande le résumé
        const url = `https://www.omdbapi.com/?apikey=${api_key}&i=${filmId}&plot=full`;
        //On stock les données 
        const response = await fetch (url);
        if (!response.ok){
            throw new Error(`Erreur HTTP : ${response.status}`);
        }
        //On converti les données en JSON
        const data = await response.json();
        if (data.Response === "True"){
            //On affiche le titre du film
            filmTitle.textContent = data.Title;
            //On affiche le poster du film
            filmPoster.src = data.Poster;
            filmPoster.alt = `Affiche du film ${data.Title}`;
            //On affiche le genre du film
            filmGenre.textContent = `Genre : ${data.Genre}`;
            //On affiche les acteurs du film
            filmActors.textContent = `Acteurs : ${data.Actors}`;
            //On affiche le résumé du film
            filmPlot.textContent = data.Plot;
        } else {
            message.textContent = data.Error;
            filmDetail.hidden = true;
        }
    }catch(error){
        message.textContent = `Impossible de charger le film. Réessaie dans un instant`;
        filmDetail.hidden = true;
    }
    
};

chargerFilm();