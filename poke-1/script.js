// 【3】HTML要素の取得
const button = document.querySelector("#search-button");
const pokemon = document.querySelector("#pokemon");

button.addEventListener("click", async () => {

  const response = await fetch(
    "https://pokeapi.co/api/v2/pokemon/Ditto/"
  );

  const data = await response.json();

  pokemon.innerHTML = `
    <h2>${data.name}</h2>
    <img src="${data.sprites.front_default}">
    <p>図鑑番号：${data.id}</p>
    <p>身長：${data.height / 10} m</p>
    <p>体重：${data.weight / 10} kg</p>
  `;
});