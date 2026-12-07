// Plugin for graphi display

Chart.register(ChartDataLabels);
let allPokemeonImages = [];
let listNames = [];

let OFFSET_INDEX = 0;
let LIMIT_LOADING = 3; // mininal Value 20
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
        let liste = await response.json();
        for (let i = 0; i < liste.results.length; i += 1) {
            const pokemon = liste.results[i];
            const reponseDetail = await fetch(pokemon.url);
            const data = await reponseDetail.json();


            const typeName = data.types[0].type.name;
            const iconUrl = await getTypeIcon(typeName);

            const index = allPokemeonImages.length;
            allPokemeonImages.push(data);
            //console.log("Data: ", data);

            displayOfListPokemon(index, typeName, iconUrl);
            listNamePokemon(index);


        }

        OFFSET_INDEX += LIMIT_LOADING;
    } catch (error) {
        console.error(error);
    }
    finally {
        disableLoadingSpinner();
    }

}
//displayOfListPokemon();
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

    // If the type isn’t in the map, we stop there
    if (!typeId) return null;

    const url = `https://pokeapi.co/api/v2/type/${typeId}/`;
    let response = await fetch(url);
    let data = await response.json();

    // We use ‘?.’ to avoid errors if the API cannot find the image
    iconUrl = data.sprites?.["generation-viii"]?.["sword-shield"]?.symbol_icon;
    //iconUrl = data.sprites.versions.symbol_icon;
    //console.log(`Icon URL for the type ${data.name}:`, iconUrl);
    return iconUrl;
}


function showLoadingSpinner() {
    let mainRef = document.getElementById('loading-poke')
    mainRef.style.display = 'flex';
}

function disableLoadingSpinner() {
    let mainRef = document.getElementById('loading-poke')
    mainRef.style.display = 'none';
}

async function loadAllPokemon() {

    for (let j = 1; j <= NUMBER_OF_CALLS; j++) {
        //console.log("Call Api n°" + j + " — offset = " + OFFSET_INDEX);
        await listPokemon();
    }
}

function listNamePokemon(ID) {

    const namePokeRef = document.getElementById('name_pokemon-' + ID) // get current  name

    const singleNameRef = namePokeRef.textContent;
    listNames.push(singleNameRef);
    //console.table(listNames);

}