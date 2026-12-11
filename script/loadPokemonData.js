// Plugin for graphi display

Chart.register(ChartDataLabels);

let allPokemeonImages = [];
let allPokemonNamesList = [];
let allDataResovlved = [];
let listNames = [];

let OFFSET_INDEX = 0;
let LIMIT_LOADING = 20; // maximal avalaible 10000;
const NUMBER_OF_CALLS = 1;

const typeColors = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD"
};

const typeUrlMap = {
    normal: "1", fire: "2", water: "3", electric: "4", grass: "5", ice: "6",
    fighting: "7", poison: "8", ground: "9", flying: "10", psychic: "11",
    bug: "12", rock: "13", ghost: "14", dragon: "15", dark: "16", steel: "17", fairy: "18"
};


function init() {
    loadAllPokemon();
    filterAndsShowsNames();
}


async function listPokemon() {

    const url = `https://pokeapi.co/api/v2/pokemon/?limit=${LIMIT_LOADING}&offset=${OFFSET_INDEX}`;
    showLoadingSpinner();
    try {
        await new Promise(r => setTimeout(r, 1500));
        const response = await fetch(url);
        let data = await response.json();
        allPokemonNamesList = allPokemonNamesList.concat(data.results);
        let allDataImage = data.results.map(callbackFunction);
        allDataResovlved = await Promise.all(allDataImage);
        allData(allDataResovlved)
        OFFSET_INDEX += LIMIT_LOADING;
    } catch (error) {
        console.error(error);
    }
    finally {
        disableLoadingSpinner();
    }
    OFFSET_INDEX += LIMIT_LOADING
}


async function allData(obj) {

    for (let i = 0; i < obj.length; i++) {
        const pokemonData = obj[i];
        const typeName = pokemonData.types[0].type.name;
        const iconUrl = await getTypeIcon(typeName);
        const index = allPokemeonImages.length;
        allPokemeonImages.push(pokemonData);
        displayOfListPokemon(index, typeName, iconUrl);
        listNamePokemon(index);
    }
}


async function callbackFunction(singlePokedata) {
    let reponse = await fetch(singlePokedata.url);
    return await reponse.json();
}


//display download data
function displayOfListPokemon(ID, typeName, iconUrl) {

    const pokemon = allPokemeonImages[ID];
    const mainType = pokemon.types[0].type.name;
    const bgColor = typeColors[mainType] || "#68A090";
    let elementRef = document.getElementById("pokemon_view_top");
    elementRef.innerHTML += getSingleImagetemplate(allPokemeonImages[ID], ID, bgColor, typeName, iconUrl);

}


// getting badge image from pokeAPI
async function getTypeIcon(typeName) {

    const typeId = typeUrlMap[typeName];
    const url = `https://pokeapi.co/api/v2/type/${typeId}/`;
    let response = await fetch(url);
    let data = await response.json();
    iconUrl = data.sprites?.["generation-viii"]?.["sword-shield"]?.symbol_icon;
    return iconUrl;
}

// display loading process
function showLoadingSpinner() {

    let mainRef = document.getElementById('loading-poke');
    if (mainRef) mainRef.style.display = 'flex';
    const container = document.querySelector('.container-wrapper');
    if (container) container.classList.add('is-loading');
}


// desable loading process
function disableLoadingSpinner() {

    let mainRef = document.getElementById('loading-poke');
    if (mainRef) mainRef.style.display = 'none';
    const container = document.querySelector('.container-wrapper');
    if (container) container.classList.remove('is-loading');
}


async function loadAllPokemon() {

    const btn = document.getElementById("load-more-button");
    if (btn) btn.disabled = true;
    try {
        for (let j = 1; j <= NUMBER_OF_CALLS; j++) {
            await listPokemon();
        }
    } catch (error) {
        console.error(error);
    } finally {

        if (btn) btn.disabled = false;
    }
}


function capitalizeFirstLetter(name) {
    if (!name) return "";
    const firstLetter = name.charAt(0).toUpperCase();
    const restOfWord = name.slice(1);
    return firstLetter + restOfWord;
}


function listNamePokemon(ID) {

    const namePokeRef = document.getElementById('name_pokemon-' + ID)
    const singleNameRef = namePokeRef.textContent;
    const capitalizedName = capitalizeFirstLetter(singleNameRef);
    listNames.push(capitalizedName);

}


