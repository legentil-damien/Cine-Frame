const tendancesResults = document.getElementById("tendances-results");
const filmsTendances = ["tt42826707","tt43622004","tt41592086","tt11995650","tt7526136","tt34385689"];

async function chargerTendances() {
    const limiteAffiche = 3;
    for (let i= 0; i < limiteAffiche; i++){
        const filmId = filmsTendances[i];
    
        try{
            const url = `https://www.omdbapi.com/?apikey=${api_key}&i=${filmId}&plot=short`;
            const response = await fetch (url);
            if (!response.ok){
                throw new Error(`Erreur HTTP : ${response.status}`);
            }
            const data = await response.json();
            if (data.Response === "True"){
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
}

chargerTendances();