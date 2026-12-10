
async function prepareDialogData(obj) {

    const mainType = obj.types[0].type.name;
    const bgColor = typeColors[mainType] || "#68A090";
    const typesWithIcones = await getTypesIcons(obj);
    const evolutionNames = await getEvolutionData(obj);

    const shinyImage = obj.sprites.other.home.front_shiny;
    return {
        id: obj.id,
        name: obj.species.name,
        image: obj.sprites.other.home.front_default,
        shinyImage: shinyImage,
        bgColor: bgColor,
        height: (obj.height / 10).toFixed(2) + " m",
        weight: (obj.weight / 10).toFixed(2) + " kg",
        abilities: obj.abilities.map(a => a.ability.name).join(", "),
        types: typesWithIcones,
        evolutions: evolutionNames,

    };
}


async function getTypesIcons(obj) {
    let typesWithIcones = [];
    for (let i = 0; i < obj.types.length; i++) {
        const typeName = obj.types[i].type.name;
        const iconUrl = await getTypeIcon(typeName);
        typesWithIcones.push({
            name: typeName,
            icon: iconUrl
        });
    }
    return typesWithIcones;
}


async function getEvolutionData(obj) {

    const speciesResponse = await fetch(obj.species.url);
    const speciesData = await speciesResponse.json();
    // data Evolution load
    const evolutionResponse = await fetch(speciesData.evolution_chain.url);
    const evolutionData = await evolutionResponse.json();
    let evolutionNames = [];
    let currentChain = evolutionData.chain;
    while (currentChain) {
        evolutionNames.push(currentChain.species.name);
        if (currentChain.evolves_to.length > 0) {
            currentChain = currentChain.evolves_to[0];
        } else {
            currentChain = null;
        }
    }
    return evolutionNames;
}


async function openPokemonDialog(ID) {

    const dialog = document.getElementById("dialog");
    if (!dialog) {
        console.error("Error!");
        return;
    }
    const obj = allPokemeonImages[ID];
    const data = await prepareDialogData(obj);
    const htmlContent = getDialogTemplate(data, ID);
    dialog.innerHTML = htmlContent;
    dialog.showModal();
}


function closePokemonDialog() {

    document.getElementById("dialog").close();
}


function showDialogTab(event, tabName, ID) {

    event.preventDefault();
    const dialog = document.getElementById("dialog");
    const allContents = dialog.querySelectorAll(".tab-content");
    getAllContent(allContents);
    const selectedContent = document.getElementById("dialog-" + tabName + "-content");
    if (selectedContent) {
        selectedContent.classList.add("active");
    }
    const allLinks = dialog.querySelectorAll(".tab-link");
    getAllLinks(event, tabName, allLinks, ID);

}


function getAllContent(obj) {

    for (let i = 0; i < obj.length; i++) {
        obj[i].classList.remove("active");
    }
    return obj
}


function getAllLinks(event, params, obj, ID) {
    for (let i = 0; i < obj.length; i++) {
        obj[i].classList.remove("active");
    }
    event.target.classList.add("active");
    if (params === "stats") {
        setTimeout(() => {
            renderDialogChart(ID);
        }, 50);
    }

}

function changeDialogPokemon(currentID, direction) {
    let newID = currentID + direction;
    if (newID < 0) {
        newID = allPokemeonImages.length - 1;
        showToastMessage("Passage au dernier Pokémon ! 🚀");
    }
    else if (newID >= allPokemeonImages.length) {
        newID = 0; showToastMessage("Retour au premier Pokémon ! 🔄");
    }

    openPokemonDialog(newID);
}

function showToastMessage(text) {
    const dialog = document.getElementById("dialog");
    if (!dialog) return;
    const oldMessage = dialog.querySelector(".toast-message");
    if (oldMessage) oldMessage.remove();
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.textContent = text;
    dialog.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 2500);
}