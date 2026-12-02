// fonction pour éviter de recreer une navbar et un footer dans chaque page HTML a la main
async function loadComposant(url, elementID) {
    try{
        const response = await fetch(url);
        //On lit le texte
        const html = await response.text();
        // On injecte le texte recup
        document.getElementById(elementID).innerHTML = html;
    } catch (erreur){
        console.error(`Erreur de chargement pour ${url} : `, erreur )
    }
 }
// On appelle la fonction pour le chargement de la nav et du footer
 loadComposant('/html/navbar.html', 'navbar-container');
 loadComposant('/html/footer.html', 'footer-container');