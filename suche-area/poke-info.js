function getInfoAboutPoke() {

}

function getInfoInInch(ID) {
    const inch = 2.54;
    const valueOfPouces = allPokemeonImages[ID].height;
    valueOfPouces.toFixed(2).replace(".", ",")
    const res = valueOfPouces * inch;
    return res.toFixed(2).replace(".", ",") + " cm";
}

function getInfoInPfund(ID) {
    const inch = 2.20462262;
    const valueOfPouces = allPokemeonImages[ID].height;
    valueOfPouces.toFixed(2).replace(".", ",")
    const res = valueOfPouces * inch;
    return res.toFixed(2).replace(".", ",") + " cm";
}

function getInfoAbility(obj) {
    let resultat = "";

    for (let i = 0; i < obj.abilities.length; i++) {
        resultat = resultat + obj.abilities[i].ability.name;

        if (i < obj.abilities.length - 1) {
            resultat = resultat + ", ";
        }
    }
    return resultat;

}

function showTab(event, id, tabName) {
    //  Prevents the page from jumping to the top 
    event.preventDefault();

    // You retrieve the card of the Pokémon in question
    const card = document.getElementById("pokemon_wrapper_" + id);

    //Hide ALL the content
    const allContents = card.querySelectorAll(".tab-content");
    for (let i = 0; i < allContents.length; i++) {
        allContents[i].style.display = "none";
    }
    // 4. Display ONLY the requested content
    const selectedContent = document.getElementById(tabName + "-content-" + id);
    if (selectedContent) {
        selectedContent.style.display = "flex";
    }

    // We change the colour of the link
    const allLinks = card.querySelectorAll(".tab-link");
    for (let i = 0; i < allLinks.length; i++) {
        allLinks[i].classList.remove("active"); //  
    }
    event.target.classList.add("active");
}