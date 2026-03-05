const container = document.getElementById("charactersContainer");
const searchInput = document.getElementById("searchInput");

async function fetchCharacters(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        renderCharacters(data.results);
    } catch {
        container.innerHTML = "";
    }
}

function renderCharacters(characters) {
    container.innerHTML = "";

    characters.forEach(character => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = character.image;

        const name = document.createElement("h3");
        name.textContent = character.name;

        if (character.status === "Dead") {
            name.classList.add("dead");
        } else if (character.status === "Alive") {
            name.classList.add("alive");
        }

        const status = document.createElement("p");
        status.textContent = "Status: " + character.status;

        const species = document.createElement("p");
        species.textContent = "Species: " + character.species;

        card.append(img, name, status, species);
        container.appendChild(card);
    });
}

fetchCharacters("https://rickandmortyapi.com/api/character");

searchInput.addEventListener("input", () => {
    const value = searchInput.value.trim();

    if (!value) {
        fetchCharacters("https://rickandmortyapi.com/api/character");
    } else {
        fetchCharacters(`https://rickandmortyapi.com/api/character/?name=${value}`);
    }
});