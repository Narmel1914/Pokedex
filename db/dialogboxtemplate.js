function getDialogTemplate(data, ID) {
    return /*html*/ `
         <article id="pokemon_wrapper_${ID}" class="pokemon_wrapper_cards" >
            <button class="modal-close-btn" id="close-dialog-button" aria-label="close-dialog" onclick="closePokemonDialog()">✖</button>
        
            <div class="card_poke_top">
                <div class="name_id_pokemon">
                    <div id="overlay-pokemon-name">#${data.id}</div>
                    <div id="name_pokemon">${data.name}</div>
                </div>

                <div class="carousel_single_pokemon" style="background-color:${data.bgColor}">
                    <div class="type-labels-top-left">
                            ${data.types.map(t => `
                                <span class="type-name-label" style="background-color: ${typeColors[t.name]};">
                                    ${t.name}
                                </span>
                            `).join('')}
                    </div>
                    <button id="prev-button" class="arrow arrow-left"  aria-label="preview-poke" onclick="changeDialogPokemon(${ID}, -1)">&#10094;</button>
                            <img id="dialog-image" class="dialog-image" src="${data.image}" alt="${data.name}">
                    <button  id="next-button" class="arrow arrow-right"  aria-label="next-poke" onclick="changeDialogPokemon(${ID}, 1)">&#10095;</button>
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
                        <a href="#" class="tab-link" onclick="showDialogTab(event, 'evolution', ${ID})">Evolution</a>
                        <a href="#" class="tab-link" onclick="showDialogTab(event, 'shiny', ${ID})">Shiny</a>
                </div>
    
                <div class="tab-content active" id="dialog-about-content">
                    <table class="modal-stats-table">
            
                        <tr><th>Species</th><td>${data.name}</td></tr>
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

                <div id="dialog-evolution-content" class="tab-content">
                    <h5> Evolution </h5>
                    <p class="evolution-text"> ${data.evolutions.join("➔")} </p>
                </div>

            <div id="dialog-shiny-content" class="tab-content">
                    <h5> Shiny Form </h5>
                    <div class="shiny-image-container">
                    <img src="${data.shinyImage}" alt="${data.name} shiny" class="dialog-image">
            </div>
            </div>
        </div>
    </article>
    `;
}