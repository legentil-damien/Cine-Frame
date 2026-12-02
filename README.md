<div align="center">


![Typing SVG](https://typingsvg.vercel.app/api/svg?cursorStyle=block&lines=%5B%7B%22text%22%3A%22CineFrame%22%2C%22typingSpeed%22%3A0.2%2C%22deleteSpeed%22%3A0.1%7D%2C%7B%22text%22%3A%22Devoir+pour+SUPINFO%22%2C%22typingSpeed%22%3A0.2%2C%22deleteSpeed%22%3A0.1%7D%5D)

</div>

---

<div align="center">
<p><strong>Technologies utilisées :</strong></p>

[![My Skills](https://skillicons.dev/icons?i=js,html,css)](https://skillicons.dev)

</div>
<hr>
<div align="left">

<h1>Présentation du projet : </h1>

<p><strong>CineFrame</strong> est un site sur lequel on peut chercher des films via l'API OMDb et ainsi avoir des informations telles que la jaquette, un résumé, le genre, les acteurs, la date de sortie, les notes de Internet Movie Database et de Metacritic (si disponible dans la base de donnée), et voir la bande-annonce (via une recherche sur youtube).</p>

<h1>Lien du dépôt :</h1>
<a href ="https://github.com/legentil-damien/Cine-Frame.git" target="_blank">https://github.com/legentil-damien/Cine-Frame.git</a>
<h1>Comment obtenir une clef api OMDb : </h1>

- Il suffit de se rendre sur le site <a href="https://www.omdbapi.com/" target="_blank">OMDb</a>.
- Se rendre dans l'onglet API Key
- Choisir le type de clef que vous souhaitez (Patreon ou Free)
- Ensuite, renseignez votre Email afin de recevoir votre clé et de l'activer !
- Créez le fichier <strong>config.local.js</strong> dans le dossier <strong>js</strong>.
- Enfin, dans le fichier config.local.js, mettez `const api_key = "";` et entrez votre clé api entre les guillemets.

<h1> Comment mettre en route le site : </h1>

- Ouvrir le dossier du projet dans VS Code.
- Installer l'extension <strong>Live Server</strong>
- Configurer la clef OMDb comme indiqué plus haut
- Faites un clic droit sur index.html, puis <strong>Open with Live Server</strong>

Le navigateur ouvrira alors le site en `http`




<details>

<summary><h1><strong> Cahier des charges</strong></h1></summary>

Un site web, contenant au moins les 3 pages suivantes :

 <strong> index.html</strong> : Page d'accueil du site internet montrant les films tendances

 <strong> search.html </strong>: Page permettant de rechercher des films

 <strong> movie.html </strong>: Page permettant d'afficher les détails d'un film
<br>
<br>
<br>
   <h2><strong> index.html </strong></h2>

    Afficher quelques films (3 minimum) contenus par la base de données que vous considérez en tendance
    Pour chaque film, les informations suivantes doivent êtres affichées :
    Son poster, son nom
    Un lien pour en savoir plus (devra rediriger vers movie.html)
    Bonus : Un petit résumé du film
    Ajouter un bouton pour charger plus de films


<h2><strong> search.html</strong> </h2>

    La page devra contenir :

    Une barre de recherche
    Les résultats de la recherche en temps réel
    Interdiction de causer un rechargement de la page pendant ou après la recherche
    Un bouton pour charger plus de résultats de recherche

<h3><strong>Pour chaque résultat de la recherche affichée :</strong></h3>

    Le poster du film
    Le titre du film
    Un lien pour en savoir plus (devra rediriger vers movie.html)


<h2><strong>movie.html</strong></h2>

    La page devra contenir :

    Le titre du film
    Le poster du film
    Le grand résumé du film
    Le genre du film
    Les acteurs

<h3><strong>Bonus :</strong></h3>

    Les notes obtenues par le film
    La date de sortie du DVD a été remplacée par la date de sortie avec autorisation du formateur (formatée en français : jj/mm/aaaa).

<h2><strong>Git</strong></h2>

    La bonne gestion du dépôt distant sur GitHub
    L'organisation des branches
    Le nom des messages de commit

<h2><strong>Qualité</strong></h2>

    Interface soignée
    Interface responsive, mobile-first puis desktop
    Code lisible, correctement segmenté et propre
    Bonnes pratiques d'accessibilité

</details>

</div>