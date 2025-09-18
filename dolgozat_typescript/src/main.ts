import "bootstrap/dist/css/bootstrap.css";
import type { Root, Game } from "./interfaces";
import "./style.css";

let file: Root;
let games: Game;

async function fetchRatings() {
  const response = await fetch("/ratings.json");
  const data = await response.json();
  file = data as Root;
  games = data.games as Game;

  return data;
}

function displayAverage() {
  const header = document.getElementById("atlag") as HTMLHeadElement;
  let roundedAverage = Math.round(file.average * 100) / 100;
  header.innerHTML = `<h1>A játékok értékelésének átlaga: ${roundedAverage}</h1>`;
}

function gameCard(title: string, rating: string, backgroundColor?: string) {
  const games = document.getElementById("games") as HTMLDivElement;
  let div = document.createElement("div");
  div.className = "card cols-sm-1 col-md-2 col-lg-2 m-2";
  div.style.backgroundColor = backgroundColor ? backgroundColor : "white";
  let div_body = document.createElement("div");
  div_body.className = "card-body";
  let h5 = document.createElement("h5");
  h5.className = "card-title";
  h5.innerText = title;
  let p = document.createElement("p");
  p.className = "card-text";
  p.innerText = `Értékelés: ${rating}`;
  div_body.appendChild(p);
  div_body.appendChild(h5);
  div.appendChild(div_body);
  games.appendChild(div);
}

function displayGames() {
  file.games.forEach((game) => {
    let round = Math.round(game.rating);
    switch (round) {
      case 1:
        gameCard(game.name, "⭐", getBackgroundColor(game.rating));
        break;
      case 2:
        gameCard(game.name, "⭐⭐", getBackgroundColor(game.rating));
        break;
      case 3:
        gameCard(game.name, "⭐⭐⭐", getBackgroundColor(game.rating));
        break;
      case 4:
        gameCard(game.name, "⭐⭐⭐⭐", getBackgroundColor(game.rating));
        break;
      case 5:
        gameCard(game.name, "⭐⭐⭐⭐⭐", getBackgroundColor(game.rating));
        break;
      default:
        gameCard(game.name, "Nincs értékelés");
        break;
    }
  });
}

function getBackgroundColor(rating: number): string {
  if (rating >= 4.8) {
    return "#e3ffd8ff";
  }
  if (rating <= 4) {
    return "lightyellow";
  } 
  else {
    return "white";
  }
}

async function main() {
  await fetchRatings();
  displayAverage();
  displayGames();
}

main();
