// On recup les eelements du ficheir HTML
const tendancesResults = document.getElementById("tendances-results");
const chargerPlusTendance = document.getElementById("charger-plus-tendances");
// On crée un tableau avec l'id de 6 films
const filmsTendances = ["tt42826707","tt27543632","tt41592086","tt11995650","tt7526136","tt34385689"];
let prochainIndex = 0;

async function chargerTendances() {
    chargerPlusTendance.disabled = true;
    const limiteAffiche = 3;
    const fin = Math.min(prochainIndex + limiteAffiche, filmsTendances.length)
    for (let i= prochainIndex; i < fin; i++){
        const filmId = filmsTendances[i];
        try{
            // On,lit les données dans le cache de Session du navigateur
            let data;
            const cache = sessionStorage.getItem(`film-${filmId}`);
            // Si les films sont dans le cache, alors on les affiche,
            // sinon on lance une requête à OMDB. ça évite de lancer des requêtes 
            // pour rien et les films chargent plus vite
            if (cache !== null){
                data = JSON.parse(cache);
            } else {

                //On construit l'URL avec la clé api,l'ID du fil et une petite description.
                const url = `https://www.omdbapi.com/?apikey=${api_key}&i=${filmId}&plot=short`;
                const response = await fetch (url);
                if (!response.ok){
                    throw new Error(`Erreur HTTP : ${response.status}`);
                }
                //On convertit la réponse en JSON
                data = await response.json();
            }
            //Si la réponse est true, alors on crée et affiche les différents éléments
            if (data.Response === "True"){
                //On enregistre les films dans le cache
                sessionStorage.setItem(`film-${filmId}`, JSON.stringify(data));
                const carte = document.createElement("article");
                carte.classList.add("carte-film");
                tendancesResults.appendChild(carte)

                const title = document.createElement("p"); 
                title.textContent = data.Title;
                carte.appendChild(title)

                const affiche = document.createElement("img");
                affiche.classList.add("affiche");
                affiche.src = data.Poster;
                affiche.alt = `Affiche du film ${data.Title}`;
                carte.appendChild(affiche);

                const plot = document.createElement("p"); 
                plot.textContent = `${data.Plot}`
                carte.appendChild(plot);

                const lien = document.createElement("a"); 
                lien.textContent = "En savoir plus";
                lien.href = (`html/movie.html?id=${data.imdbID}`)
                carte.appendChild(lien);
                console.log(data);
            }else {
                console.log(data.Error)
            }
        }catch(error){
            console.error(error)
        }
    }
     prochainIndex = fin;
     chargerPlusTendance.disabled = prochainIndex>=filmsTendances.length;
}

chargerPlusTendance.addEventListener("click", function(){
    chargerTendances();
    chargerPlusTendance.hidden = true;
})

chargerTendances();