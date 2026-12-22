let allNames = listNames; // soucrce where we are will filter
let currentNames = []; // Actual value
let filter;

//  filter function
filterAndsShowsNames();


function filterAndsShowsNames() {

    const inputElement = document.getElementById("search-input");
    const searchText = inputElement.value.trim().toLowerCase();
    const container = document.getElementById("pokemon_view_top");
    const loadMoreBtn = document.getElementById("load-more-button");

    if (searchText.length < 3) {
        if (loadMoreBtn) loadMoreBtn.style.display = "flex";
        container.innerHTML = "";
        for (let i = 0; i < allPokemeonImages.length; i++) {
            const pokemon = allPokemeonImages[i];
            const typeName = pokemon.types[0].type.name;
            const iconUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/symbols/${typeName}.png`;
            displayOfListPokemon(i, typeName, iconUrl);
        }
        return;
    }

    if (loadMoreBtn) loadMoreBtn.style.display = "none";
    showLoadingSpinner();
    setTimeout(() => {
        disableLoadingSpinner();
    }, 3);

    container.innerHTML = "<p> Please Wait the process.</p>";
    const results = allPokemonNamesList.filter(p => p.name.includes(searchText));

    container.innerHTML = "";
    const limitResults = results.slice(0, 20);
    getAllPokeName(limitResults);
}


async function getAllPokeName(params) {

    for (let i = 0; i < params.length; i++) {
        const match = params[i];
        let index = allPokemeonImages.findIndex(p => p.name === match.name);
        if (index === -1) {
            const response = await fetch(match.url);
            const data = response.json();
            index = allPokemeonImages.length;
            allPokemeonImages.push(data);
        }
        const pokemon = allPokemeonImages[index];
        const typeName = pokemon.types[0].type.name;
        const iconUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/symbols/${typeName}.png`;

        displayOfListPokemon(index, typeName, iconUrl);
    }
    return allPokemeonImages
}
