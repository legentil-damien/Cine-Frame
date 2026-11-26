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
const filmDate = document.getElementById("film-date");
const filmNote = document.getElementById("film-note");
const bandeAnnonce = document.getElementById("bande-annonce")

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
            console.log(data);
            //On affiche le titre du film
            filmTitle.textContent = data.Title;
            //On affiche le poster du film
            filmPoster.src = data.Poster;
            filmPoster.alt = `Affiche du film ${data.Title}`;
            //On affiche les acteurs du film
            filmActors.textContent = `Acteurs : ${data.Actors}`;
            //On affiche le résumé du film
            filmPlot.textContent = data.Plot;
            //On affiche le genre du film
            filmGenre.textContent = `Genre : ${data.Genre}`;
            //On affiche la note  du film
            filmNote.textContent = "";
            if (data.Ratings.length === 0){
                filmNote.textContent = "Aucune note disponible"
            }else{
                data.Ratings.forEach(function(note){
                filmNote.textContent += `${note.Source} : ${note.Value} | `;
            });}
            if (!data.Released || data.Released === "N/A"){
                filmDate.textContent = "Date non disponible"
            } else {
                // On récup la date dans le JSON
                const dateSortie = new Date(data.Released);
                //On affiche la date du dvd du film
                filmDate.textContent = ` Date de sortie : ${dateSortie.toLocaleDateString("fr-FR")}`
                //On affiche le lien de la bande annonce
                const urlYoutube = `https://www.youtube.com/results?search_query=bande+annonce+${data.Title}`;
                bandeAnnonce.textContent = "Voir la bande anonce"
                bandeAnnonce.href = urlYoutube;
                bandeAnnonce.target = "blank_";

            }
        } else {
            message.textContent = data.Error;
            filmDetail.hidden = true;
        }
    }catch(error){
        console.error(error)
        message.textContent = `Impossible de charger le film. Réessaie dans un instant`;
        filmDetail.hidden = true;
    }
    
};

chargerFilm();