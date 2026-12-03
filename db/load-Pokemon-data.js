let allPokemeonImages = [];


let OFFSET_INDEX = 0;
let LIMIT_LOADING = 10;
const number = 10;
listPokemon(20);
async function listPokemon(liste) {

    const url = `https://pokeapi.co/api/v2/pokemon/?limit=${LIMIT_LOADING}&offset=${OFFSET_INDEX}`;

    showLoadingSpinner();
    try {
        await new Promise(r => setTimeout(r, 1500));
        const response = await fetch(url);
        liste = await response.json();
        for (let i = 0; i < liste.results.length; i += 1) {
            const pokemon = liste.results[i];
            const reponseDetail = await fetch(pokemon.url);
            const data = await reponseDetail.json();
            const index = allPokemeonImages.length;
            allPokemeonImages.push(data);
            //console.log("Data: ", data);


            displayOfListPokemon(index);

        }

        OFFSET_INDEX = OFFSET_INDEX + number;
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