let allNames = listNames; // soucrce where we are will filter
let currentNames = []; // Actual value


//  filter function

let filter;

filterAndsShowsNames();
function filterAndsShowsNames() {

    const inputElement = document.getElementById("search-input");
    const searchText = inputElement.value.trim().toLowerCase();

    if (searchText.length < 3) {
        currentNames = allNames;
        //console.log("Fewer than 3 characters - sdisplay all");
        return;
    }
    currentNames = allNames.filter(allNames => {

        return allNames.toLowerCase().includes(searchText);
    });

    console.log("currentNames", currentNames);
    //inputElement.value = "";
}

/*
filterWord();
function filterWord() {
    let searchText;
    for (let i = 0; i < listNames.length; i++) {
        searchText = listNames[i].toLowerCase().slice(0, 3);
        console.log("searchtext", searchText);

    }
    return searchText;
} */