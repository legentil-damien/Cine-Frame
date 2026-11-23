const search = document.getElementById("search");
const results = document.getElementById("results");

search.addEventListener("input",async function(){

    //On vide les résultats pour être sûr que la page soit vierge.
    results.textContent = "";

    // On supprime les espaces et vérifie que la recherche n'est pas vide
    const query = search.value.trim();
    if (query === ""){
        return
    }

    // On construit l'URL avec la saisie + la clé API
    const url = `https://www.omdbapi.com/?apikey=${api_key}&s=${encodeURIComponent(query)}`;
    

    const response = await fetch (url);

    const data = await response.json();
    if (query !== search.value.trim()){
        return
    }

    // On vérifie s'il y a du contenu dans le tableau, sinon on affiche une erreur.
    if (data.Response === "True"){
        // On parcourt le tableau de recherche
        for (let i = 0 ; i < data.Search.length ; i ++){
            // affiche chaque titre de film
            const title = document.createElement("p"); 
            title.textContent = data.Search[i].Title;
            results.appendChild(title)

            // affiche l'image de chaque films
            const affiche = document.createElement("img");
            affiche.src = data.Search[i].Poster;
            affiche.alt = `Affiche du film ${data.Search[i].Title}`;
            results.appendChild(affiche);

            //Affiche "en savoir plus" de chaque film avec son propre ID.
            const lien = document.createElement("a"); 
            lien.textContent = "En savoir plus";
            lien.href = (`./movie.html?id=${data.Search[i].imdbID}`)
            results.appendChild(lien);
        }
    } else {
        console.log(`Erreur: ${data.Error}`)
    }
    
});