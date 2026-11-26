const search = document.getElementById("search");
const results = document.getElementById("results");
const loadMore = document.getElementById("load-more");
const message = document.getElementById("message");
let page = 1;
let timer;

loadMore.hidden = true;


search.addEventListener("input",async function(){
    //On vide les résultats pour être sûr que la page soit vierge.
    results.textContent = "";
    message.textContent="";
    page = 1;
    loadMore.disabled = true;
    //On annule le delai quand tape une nouvelle lettre, puis on relance le délai de 300 ms pour éviter des requêtes inutiles
    clearTimeout(timer);
    timer= setTimeout(chargerFilms, 350);
    
});
//On passe à la page suivante quand on clique sur le bouton
loadMore.addEventListener('click', function(){
    if (search.value.trim() === ""){
        return
    }
        loadMore.disabled = true;
        page ++;
        chargerFilms();
    })

async function chargerFilms() {
    // On supprime les espaces et vérifie que la recherche n'est pas vide
    const query = search.value.trim();

    // On desactive le bouton pendant la recherche
    loadMore.disabled = true;
    if (query === ""){
        return
    }
    let resteDesPages = false;
    try{
        // On construit l'URL avec la saisie + la clé API et la page
        const url = `https://www.omdbapi.com/?apikey=${api_key}&s=${encodeURIComponent(query)}&page=${page}`;
        

        const response = await fetch (url);

        const data = await response.json();

        // On vérifie s'il y a du contenu dans le tableau, sinon on affiche une erreur.
        if (data.Response === "True"){
            // On calcule le nombre de resulats et on le divise par 10 pour avoir le nombre de page
            const nombreResultat = Number(data.totalResults) / 10
            const pageMax = Math.ceil(nombreResultat)

            // On verif si on est sur la dernière page
            if (page < pageMax){
                resteDesPages = true;
            }

            // On parcourt le tableau de recherche
            for (let i = 0 ; i < data.Search.length ; i ++){
                const carte = document.createElement("article");
                carte.classList.add("carte-film");
                // affiche chaque titre de film
                const title = document.createElement("p"); 
                title.textContent = data.Search[i].Title;
                carte.appendChild(title)

                // affiche l'image de chaque films
                const affiche = document.createElement("img");
                affiche.classList.add("affiche");
                affiche.src = data.Search[i].Poster;
                affiche.alt = `Affiche du film ${data.Search[i].Title}`;
                carte.appendChild(affiche);

                //Affiche "en savoir plus" de chaque film avec son propre ID.
                const lien = document.createElement("a"); 
                lien.textContent = "En savoir plus";
                lien.href = (`./movie.html?id=${data.Search[i].imdbID}`)
                carte.appendChild(lien);

                //Affiche la carte avec toute les infos
                results.appendChild(carte)

                //On affiche le bouton 
                loadMore.hidden = false;
            }
        } else {
           message.textContent = `Erreur: ${data.Error}`;
        }
    } catch(error){
        console.error(error)
        if (query === search.value.trim()){
            message.textContent = `Impossible de charger des films. Réessaie dans un instant.`
        }
    } finally{
        if (query === search.value.trim()){
            loadMore.disabled = !resteDesPages;
        }
    }
};