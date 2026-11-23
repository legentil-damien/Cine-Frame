const search = document.getElementById("search")

search.addEventListener("input",async function(){

    // On supprime les espaces et vérifie que la recherche n'est pas vide
    const query = search.value.trim();
    if (query === ""){
        return
    }

    // On construit l'URL avec la saisie + la clé API
    const url = `https://www.omdbapi.com/?apikey=${api_key}&s=${encodeURIComponent(query)}`;
    

    const response = await fetch (url);

    const data = await response.json();

    // On vérifie s'il y a du contenu dans le tableau, sinon on affiche une erreur.
    if (data.Response === "True"){
        // On parcourt le tableau de recherche et affiche chaque titre de film
        for (let i = 0 ; i < data.Search.length ; i ++){
            console.log(data.Search[i].Title)
        }
    } else {
        console.log(`Erreur: ${data.Error}`)
    }
    
});