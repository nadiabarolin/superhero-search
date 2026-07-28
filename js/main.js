// ==== ELEMENTOS DEL DOM ==== //
const searchInput = document.getElementById("search-input");
const publisherFilter = document.getElementById("publisher-filter");
const ordenSelect = document.getElementById("orden-select");
const heroList = document.getElementById("hero-list");
const previousButton = document.querySelector(".previous");
const nextButton = document.querySelector(".next");
const pageNumber = document.querySelector(".page-number");
const heroModal = document.getElementById("hero-modal");
const closeButton = document.querySelector(".close-modal");
const themeButton = document.querySelector("#theme-button");



//  ==== VARIABLES ==== //

let heroes = [];
let heroesFiltered = [];
let currentPage = 1;
const heroesPerPage = 15; 

// ==== TRAE API ==== //
async function loadHeroes() {
    heroList.innerHTML = `
    <div class="loader">
        <p>Cargando héroes...</p>
    </div>
    `;

 const answer = await fetch(
    "https://akabab.github.io/superhero-api/api/all.json" );
 
    heroes = await answer.json();
    heroesFiltered = [...heroes];

    populatePublisher();
    renderHeroes();
}

// ==== CREA TARJETAS + PAGINACIÓN ==== //
function renderHeroes(){
    
    const start = (currentPage - 1) * heroesPerPage;
    const end = start + heroesPerPage;
    const heroesPage = heroesFiltered.slice(start,end);
    const totalPages = Math.ceil(heroesFiltered.length / heroesPerPage);
    pageNumber.textContent = `${currentPage} / ${totalPages}`;

    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;

    heroList.innerHTML = "";

    heroesPage.forEach((hero)=>{
        const card = document.createElement("div");
        card.classList.add("hero-card");
        card.dataset.id = hero.id;

        const image = document.createElement("img");
        image.src = hero.images.md;
        image.alt = hero.name;

        const info = document.createElement("div");
        info.classList.add("hero-info");

        const name = document.createElement("h3");
        name.textContent = hero.name;

        const publisher = document.createElement("p");
        publisher.textContent = hero.biography.publisher;

        info.appendChild(name);
        info.appendChild(publisher);

        card.appendChild(image);
        card.appendChild(info);

        heroList.appendChild(card);

    });
 
}

// ==== BÚSQUEDA ==== //
function filterHeroes(){
    const text = searchInput.value.toLowerCase().trim();
    const publisher = publisherFilter.value;

    heroesFiltered = heroes.filter((hero)=>{

        const matchName = hero.name
        .toLowerCase()
        .includes(text);

        const matchEditorial= 
        publisher === "" || hero.biography.publisher === publisher;

    
        return matchName && matchEditorial;
    });
    currentPage = 1;
    renderHeroes();
}

// ==== EDITORIAL ==== //
function populatePublisher(){
    const publishers = [
        ...new Set(
            heroes
            .map((hero) => hero.biography.publisher)
            .filter((publisher)=> 
                publisher && publisher !== "-")
        )
    ];

    publishers.sort();

    publishers.forEach((publisher)=>{
        const option = document.createElement("option");
        
        option.value = publisher;
        option.textContent = publisher;

        publisherFilter.appendChild(option);
    });
    
    
}

// ==== ORDEN AZ/ZA ====
function sorHeros(){
    const order = ordenSelect.value;

    heroesFiltered.sort((a,b)=>{
        
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();

        if(order === "az"){

            return nameA.localeCompare(nameB);

        } else{

            return nameB.localeCompare(nameA);
        }
    });

    renderHeroes();
}

// ==== EVENTOS ==== //
searchInput.addEventListener("input",filterHeroes);
publisherFilter.addEventListener("change",filterHeroes);
ordenSelect.addEventListener("change",sorHeros);

// ==== BOTON ANTERIOR ==== //
nextButton.addEventListener("click",()=>{
    const totalPages = Math.ceil(
        heroesFiltered.length / heroesPerPage
    );

    if(currentPage < totalPages){
        currentPage++;
        renderHeroes();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
    
});

// ==== BOTON SIGUIENTE ==== //
previousButton.addEventListener("click", ()=>{
    if(currentPage > 1){
        currentPage--;
        
        renderHeroes();

        window.scrollTo({
            top:0,
            behavior: "smooth"
        });
    }
});

// ==== DETALLES HÉROES ==== //
heroList.addEventListener("click", (event)=>{

    const card = event.target.closest(".hero-card");

    if(!card) return;

    const id = card.dataset.id;
    const hero = heroes.find((hero)=>hero.id == id);

    openModal(hero);

});

// ==== MODAL ABRIR ==== //
function openModal(hero){
    heroModal.innerHTML = `
    <div class = "modal-content">
    
        <button class="close-modal">X</button>

        <div class="modal-image">
            <img src="${hero.images.md}" alt="${hero.name}">
        </div>
        
     <div class = "modal-info">
        
        <h2>${hero.name}</h2>

        <h3>📖 Información</h3>
        <p><strong>Editorial:</strong> ${hero.biography.publisher}</p>
        <p><strong>Nombre real:</strong> ${hero.biography.fullName}</p>
        <p><strong>Primera aparición:</strong> ${hero.biography.firstAppearance}</p>
      
        <h3>👤 Apariencia</h3>
        <p><strong>Género:</strong> ${hero.appearance.gender}</p>
        <p><strong>Altura:</strong> ${hero.appearance.height[1]}</p>
        <p><strong>Peso:</strong> ${hero.appearance.weight[1]}</p>
       
        <h3>💪 Poderes</h3>
    
            <p>🧠 Inteligencia: ${hero.powerstat}</p>
            <p>💪 Fuerza: ${hero.powerstats.strength}</p>
            <p>⚡ Velocidad: ${hero.powerstats.speed}</p>
            <p>🛡️ Durabilidad: ${hero.powerstats.durability}</p>
            <p>🔥 Poder: ${hero.powerstats.power}</p>
            <p>🥊 Combate: ${hero.powerstats.combat}</p>

     </div>
      
    </div>
    `;

    heroModal.classList.add("active");

    const closeButton = document.querySelector(".close-modal");
    closeButton.addEventListener("click",closeModal);
}

// ==== MODAL CERRAR ==== //

function closeModal(){
     console.log("cerrando modal");
    heroModal.classList.remove("active");
}

// ==== MODO OSCURO ==== //
themeButton.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");


    if(document.body.classList.contains("dark-mode")){
        themeButton.textContent="☀️";
    }else{
        themeButton.textContent="🌙";
    }

});

// ==== INICIAL APP ==== //
loadHeroes();