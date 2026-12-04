let allPokemeonImages = [];
let listNames = [];

let OFFSET_INDEX = 0;
let LIMIT_LOADING = 20;
const NUMBER_OF_CALLS = 1;


function init() {
    loadAllPokemon();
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
            const index = allPokemeonImages.length;
            allPokemeonImages.push(data);
            //console.log("Data: ", data);

            displayOfListPokemon(index);
            listNamePokemon(index);

        }

        OFFSET_INDEX += + LIMIT_LOADING;
    } catch (error) {
        console.error(error);
    }
    finally {
        disableLoadingSpinner();
    }

}
//displayOfListPokemon();
function displayOfListPokemon(ID) {

    let elementRef = document.getElementById("pokemon_view_top");
    elementRef.innerHTML += getSingleImagetemplate(allPokemeonImages[ID], ID);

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
        console.log("Call Api n°" + j + " — offset = " + OFFSET_INDEX);
        await listPokemon();
    }
}

function listNamePokemon(ID) {

    const namePokeRef = document.getElementById('name_pokemon-' + ID) // get Current  name

    const singleNameRef = namePokeRef.textContent;
    listNames.push(singleNameRef);
    console.table(listNames);

}