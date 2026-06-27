//FONCTIONS

 async function fetchJSON() {
    
    try {
        
        const data = await fetch('/src/script/profils.json');    
        const dataTransformed = await data.json();

        return dataTransformed;
        
    } catch (error) {
        console.error(error);
    }
 };

 // on déclare notre fonction (cardHuman) avec un paramètre (human)
 function cardHuman(human) {
    
    // création d'un élément (article)
    const myArticle = document.createElement('article');

    // création d'un élément (h2)
    const myTitle = document.createElement('h2');
    myTitle.innerText = human.name

    // création d'un élément (img)
    const myImg = document.createElement('img');
    // on récupere la propriété (avatar) de notre object et on l'inclus dans l'attribut (src) de notre (img) 
    myImg.src = human.avatar;
    // on inclus la valeur de notre variable (myTitle) à l'attribut (alt) de notre (img)
    myImg.alt = `Portrait de : ${myTitle.innerText}`;

    // création d'un élément (p)
    const myParagraphe = document.createElement('p');
    // on inclus les propriétés (age) et (email) de notre objet dans notre (p)
    myParagraphe.innerText = `${human.age} ans - ${human.email}` 

    // ajout de notre (titre) dans l'(article)
    myArticle.append(myTitle);
    // ajout de notre (img) dans l'(article)
    myArticle.append(myImg);
    //ajout de notre (p) dans l'(article)
    myArticle.append(myParagraphe);
    // ajout de la classe (card) à notre élement (article)
    myArticle.classList.add('card'); 

    // on retourne notre (article)
    return myArticle;
 };

 function cardPet(pet) {

    const myArticle = document.createElement('article');

    const myTitle = document.createElement('h2');
    myTitle.innerText = pet.name

    const myImg = document.createElement('img');
    myImg.src = pet.avatar;
    myImg.alt = `Portrait de : ${myTitle.innerText}`;

    const myParagraphe = document.createElement('p');
    myParagraphe.innerText = `${pet.age} ans - ${pet.espece} - Propriétaire : ${pet.propriétaire}`;

    myArticle.append(myTitle);
    myArticle.append(myImg);
    myArticle.append(myParagraphe);
    myArticle.classList.add('card');

    return myArticle;
 };

 function cardXeno(xeno) {

    const myArticle = document.createElement('article');

    const myTitle = document.createElement('h2');
    myTitle.innerText = xeno.name

    const myImg = document.createElement('img');
    myImg.src = xeno.avatar;
    myImg.alt = `Portrait de : ${myTitle.innerText}`;

    const myParagraphe = document.createElement('p');
    myParagraphe.innerText = `${xeno.age} ans - ${xeno.espece} - Menace : ${xeno.menace}`;

    myArticle.append(myTitle);
    myArticle.append(myImg);
    myArticle.append(myParagraphe);
    myArticle.classList.add('card');

    return myArticle;
 };

 // on déclare notre function (profil) avec un paramètre (array)
 function profil(array) {

    // on créer un tableau vide
    let cardList = [];

    // on parcours chaque objet du tableau donné en paramètre (array)
    array.forEach(element => {
        // SI la valeur de notre objet avec la propriéré (type) est (humain)
        if (element.type === "humain") {
            // on appel à notre fonction (cardHuman) et on l'inclus à notre tableau vide que l'on a créer (cardList) avec la méthode push()
            cardList.push(cardHuman(element));
            // SINON SI la valeur de notre objet avec la propriéré (type) est (animal de compagnie)
        } else if (element.type === "animal de compagnie") {
            // on appel à notre fonction (cardPet) et on l'inclus à notre tableau vide que l'on a créer (cardList) avec la méthode push()
            cardList.push(cardPet(element));
            // SINON SI la valeur de notre objet avec la propriéré (type) est (Xeno)
        } else if (element.type === "Xeno") {
            // on appel à notre fonction (cardXeno) et on l'inclus à notre tableau vide que l'on a créer (cardList) avec la méthode push()
            cardList.push(cardXeno(element));
            // SINON
        } else {
            // on affiche un message d'erreur
            console.error("Type de Profil non Existant");
        }
    })

    // on retoune notre (tableau)
    return cardList;
 };


 function profilAll(all) {

     // on récupéré notre élément HTML qui posséde la classe (.profils)  
     const profils = document.querySelector('.profils');

     // on conserve notre fonction profil() qui avait un tableau d'objet en paramétre dans une constante 
     const cardList = profil(all);

     // on parcours tout le tableau et on ajoute dans le DOM les éléments conservé dans notre élement HTML (qui est stocké dans la variable profils)
     cardList.forEach(element => {
        profils.append(element)
    })
};


//LEAFLET

    // on met en place notre carte 
    const MAP = L.map('map').setView([43.604429, 1.443812], 14);

    // on ajoute les tuiles provenant de OpenStreetMap
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(MAP);

 
 
//FONCTION LAUNCH()

// création d'une fonction async avec un paramétre qui contient une map 
async function launch(map) {

    // on lance la fonction async fetchJSON() et on conserve sa valeur dans une variable
    const tabData = await fetchJSON();
    // on fait appel a notre fonction profilAll() en lui passant tabData qui lui contient les objets de notre API
    profilAll(tabData);

    // on parcours chaque objet
    tabData.forEach(element => {

        // on créer une variable et on inclus un marker de carte 
        const ICON = L.icon({         
            iconUrl: element.icon,  // on récupére la valeur de notre propriété icon des objets
            iconSize:     [50, 83], // taille de notre icon 
            iconAnchor:   [25, 83], // point de l'icone qui correspondra à la position du marqueur
        });

        // on créer une variable et on inclus un marqueur en récupérant les propriétés (latitude et longitude) de l'objet, on applique notre icone personnalisée qui est au dessus, et enfin on l'ajoute directement dans notre map
        const MARKER = L.marker([element.latitude, element.longitude], {icon: ICON}).addTo(MAP);

    })
}
 
    launch(map)


