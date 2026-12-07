function getDialogTemplate(data, ID) {
    return /*html*/ `
        <button class="modal-close-btn" id="close-dialog-button" onclick="closePokemonDialog()">✖</button>
      
        <div class="card_poke_top">
            <div class="name_id_pokemon">
                <div id="overlay-pokemon-name">#${data.id}</div>
                <div id="name_pokemon">${data.name}</div>
            </div>

            <div class="carousel_single_pokemon" style="background-color:${data.bgColor}">
                   <button id="prev-button" class="arrow arrow-left" onclick="changeDialogPokemon(${ID}, -1)">&#10094;</button>
                <img id="dialog-image" class="dialog-image" src="${data.image}" alt="${data.name}">
                 <button  id="next-button"class="arrow arrow-right" onclick="changeDialogPokemon(${ID}, 1)">&#10095;</button>
            </div>

            <div class="dialog-types">
                ${data.types.map(t => `
                    <div class="type-badge" style="background-color: ${typeColors[t.name]};">
                        <img src="${t.icon}" alt="${t.name}" class="type-icon-img">
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="modal-info">
            <div class="menu_poke" id="dialog-menu">
                    <a href="#" class="tab-link active" onclick="showDialogTab(event, 'about', ${ID})">About</a>
                    <a href="#" class="tab-link" onclick="showDialogTab(event, 'stats', ${ID})">Base Stats</a>
                    <a href="#" class="tab-link" onclick="showDialogTab(event, 'gender', ${ID})">Gender</a>
                    <a href="#" class="tab-link" onclick="showDialogTab(event, 'shiny', ${ID})">Shiny</a>
            </div>
   
            <div class="tab-content active" id="dialog-about-content">
                <table class="modal-stats-table">
           
                    <tr><th>Species</th><td >${data.name}</td></tr>
                    <tr><th>Height</th><td>${data.height}</td></tr>
                    <tr><th>Weight</th><td>${data.weight}</td></tr>
                    <tr><th>Abilities</th><td >${data.abilities}</td></tr>
                </table>
            </div> 

            <div id="dialog-stats-content" class="tab-content">
                <div class="chart-container">
                    <canvas id="dialog-chart-${ID}"></canvas>
                </div>
            </div>

            <div id="dialog-gender-content" class="tab-content">
                <p>The genre goes here...</p>
            </div>

            <div id="dialog-shiny-content" class="tab-content">
                <p>The Shiny image goes here.</p>
            </div>
        </div>
    `;
}