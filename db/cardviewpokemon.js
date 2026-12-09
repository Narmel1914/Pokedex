function getSingleImagetemplate(obj, ID, bgColor, typeName, iconUrl) {
    return /*html*/ `
    
            <article id="pokemon_wrapper_${ID}" class="pokemon_wrapper_card" >
                <div class="card_poke_top">
                    <div class="name_id_pokemon" >
                        <div id="id_pokemon-${ID}">#${obj.id}</div>
                        <div id="name_pokemon-${ID}">${obj.species.name}</div>
                    </div>

                    <div class="carousel_single_pokemon" style="background-color:${bgColor}">
                         <button id="prev-button" class="arrow arrow-left" onclick="changeDialogPokemon(${ID}, -1)">&#10094;</button>
                            <img id="dialog-image-${ID}" src="${obj.sprites.other.home.front_default}" alt="" tabindex=""  onclick="openPokemonDialog(${ID})">    
                         <button  id="next-button"class="arrow arrow-right" onclick="changeDialogPokemon(${ID}, 1)">&#10095;</button>
                    </div>
                    <div class="type-badge" style="background-color: ${bgColor}">
                       <img src="${iconUrl}" alt="${typeName}" class="type-icon-img">
                   
                    </div>

                </div>
                
                <div class="card_poke_bottom">
                    <div class="poke_menu_info">
                        <div class="menu_poke" id="id_menu_${ID}">
                            <a href="#" id="about-${ID}" class="tab-link active" onclick="showTab(event, ${ID}, 'about')">About</a>
                            <a href="#" id="stats-${ID}" class="tab-link" onclick="showTab(event, ${ID}, 'stats')">Base Stats</a>
                           <a href="#" class="tab-link" onclick="showDialogTab(event, 'evolution', ${ID})">Evolution</a>
                            <a href="#" id="shiny-${ID}" class="tab-link" onclick="showTab(event, ${ID}, 'shiny')">Shiny</a>
                        </div>
                        <div class="tab-content" id="about-content-${ID}">
                            <table class="about-table-poke">
                                <thead>  
                                    <tr>
                                        <th class="Species">Species:</th>
                                        <td id="name_species-${ID}">${obj.species.name}</td>
                                    </tr>
                                    <tr>
                                        <th class="Height">Height:</th>
                                        <td id="height-${ID}">${obj.height}"  (${getInfoInInch(ID)})</td>
                                    </tr>
                                    <tr>
                                        <th class="Weight">Weight:</th>
                                        <td id="weight-${ID}">${obj.weight} lbs  (${getInfoInPfund(ID)})</td>
                                    </tr>
                                    <tr>   
                                        <th class="Abilities">Abilities:</th>
                                        <td id="abilities-${ID}">${getInfoAbility(obj)}</td>
                                    </tr>
                                </thead>
                            </table> 
                        </div>

                        <div id="stats-content-${ID}" class="tab-content">

                            <div class="chart-container">
                                    <canvas id="chart-${ID}"></canvas>
                            </div>
                              
                        </div>
                        <!--  
                        <div id="dialog-evolution-content-${ID}" class="tab-content">
                            <p> Evolution goes here... </p>
                        </div>

                        <div id="shiny-content-${ID}" class="tab-content">
                            <p>The Shiny image goes here...</p>
                        </div>
                        -->
                    </div>

                </div>
                
            </article>

  
  `;

}


