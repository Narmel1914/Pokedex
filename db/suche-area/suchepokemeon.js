let allNames = ["Anna", "Paul", "Peter"]; // soucrce where we are will filter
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
    currentNames = allNames.filter(name => name.includes(filterWord));
    renderNames();
}