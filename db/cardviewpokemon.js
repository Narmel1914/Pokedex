function getSingleImagetemplate(obj, ID) {
    return /*html*/ `
    
            <article id="pokemon_wrapper_${ID}">
                <div class="name_id_pokemon">
                    <div id="id_pokemon-${ID}">#${obj.id}</div>
                    <div id="name_pokemon-${ID}">${obj.species.name}</div>
                </div>
                <div class="carousel_single_pokemon">
                    
                        <img id="big_img-${ID}" src="${obj.sprites.other.home.front_default}" alt="" tabindex="">    
                    
                </div>
                <div class="icon_bg_poke">
                        <h6>img</h6>
                </div>
            </article>

  
  `;

}



/* <button class="arrow arrow-left" id="prev-${ID}">&#10094;</button>
<button class="arrow arrow-right" id="next-${ID}">&#10095;</button>
*/