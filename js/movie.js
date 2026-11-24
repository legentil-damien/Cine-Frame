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


async function chargerFilm() {
    try{
        // On construit l'URL avec l'ID du film + la clé API et on demande le résumé
        const url = `https://www.omdbapi.com/?apikey=${api_key}&i=${filmId}&plot=full`;
        //On stock les données 
        const response = await fetch (url);
        //On converti les données en JSON
        const data = await response.json();
        console.log(data)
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
        }
    }catch(error){
        console.error(error)
    }
    
};

chargerFilm();