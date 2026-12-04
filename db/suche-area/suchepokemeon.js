let allNames = listNames; // soucrce where we are will filter
let currentNames = []; // Actual value

function init() {
    currentNames = allNames;
    renderNames
}

function renderNames() {
    for (let i = 0; i < allNames.length; i++) {
        document.getElementById('list').innweHTML += `${allNames[i]}`;

    }
}
//  filter function
function filterAndsShowsNames(filterWord) {
    let filter;

    let first3Words = document.getElementById('id_filter' + ID);
    filter = first3Words.value.trim();

    const filterWord = filterWord.length;


    currentNames = allNames.filter(name => name.includes(filterWord));
    renderNames();
}