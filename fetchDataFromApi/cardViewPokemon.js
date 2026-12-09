function getSingleImagetemplate(obj, ID, bgColor, typeName, iconUrl) {
    return /*html*/ `
    
        <article id="pokemon_wrapper_${ID}" class="pokemon_wrapper_card"   onclick="openPokemonDialog(${ID})" role="button" tabindex="0">
                <div class="card_poke_top" style="background-color: ${bgColor}">
                    
                   
                <div id="id_pokemon-${ID}" class="poke-id">#${obj.id}</div>
                    
                
                <div id="name_pokemon-${ID}" class="poke-name">${obj.species.name}</div>

                 
                <div class="poke-card-bottom">
                        
                      
                <div class="poke-types-text">
                    ${obj.types.map(t => `
                        <span class="type-text-badge" style="background-color: rgba(255, 255, 255, 0.3);">
                        ${t.type.name}
                        </span>
                    `).join('')}
                </div>

                <!-- L'image -->
                <div class="poke-image-container">
                    <img 
                        id="dialog-image-${ID}" 
                        src="${obj.sprites.other.home.front_default}" 
                        alt="${obj.species.name}" 
                       
                    >      
                </div>
            </div>
        </div>
                
     </article>

  `;

}


