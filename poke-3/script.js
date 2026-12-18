
const pokemonList = document.querySelector("#pokemon-list");
const prevButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");
let offset = 0;
const limit = 10;

async function getPokemonList() {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error("データの取得に失敗しました");
    }

    const data = await response.json();

    pokemonList.innerHTML = "";

    for (const pokemon of data.results) {
      const detailResponse = await fetch(pokemon.url);
      const detailData = await detailResponse.json();

      const li = document.createElement("li");

      li.innerHTML = `
        <img src="${detailData.sprites.front_default}">
        <p>${pokemon.name}</p>
        <p>図鑑番号：${detailData.id}</p>
      `;

      pokemonList.appendChild(li);
    }

    prevButton.disabled = !data.previous;
    nextButton.disabled = !data.next;

  } catch (error) {
    pokemonList.textContent = error.message;
  }
}

prevButton.addEventListener("click", () => {
  offset -= limit;
  getPokemonList();
});

nextButton.addEventListener("click", () => {
  offset += limit;
  getPokemonList();
});

getPokemonList();
