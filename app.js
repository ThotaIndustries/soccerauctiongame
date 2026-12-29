console.log("app loaded");

const MAX_SQUAD_SIZE = 11;
const BID_INCREMENT = 5;

const INITIAL_PLAYERS = [
  "Lionel Messi, Age 39, Price 15 million",
  "Cristiano Ronaldo, Age 41, Price 15 million",
  "Neymar Jr, Age 34, Price 10 million",
  "Lamine Yamal, Age 19, Price 30 million",
  "William Saliba, Age 25, Price 20 million",
  "Marc Cucurella, Age 28, Price 10 million",
  "Kylian Mbappé, Age 28, Price 30 million",
  "Erling Haaland, Age 26, Price 30 million",
  "Vinícius Júnior, Age 26, Price 28 million",
  "Raphinha, Age 30, Price 20 million",
  "Bukayo Saka, Age 25, Price 25 million",
  "Ousmane Dembélé, Age 29, Price 20 million",
  "Khvicha Kvaratskhelia, Age 25, Price 22 million",
  "Désiré Doué, Age 21, Price 18 million",
  "Michael Olise, Age 25, Price 20 million",
  "Julián Álvarez, Age 26, Price 22 million",
  "Harry Kane, Age 33, Price 18 million",
  "Robert Lewandowski, Age 38, Price 10 million",
  "Nico Williams, Age 24, Price 18 million",
  "Anthony Gordon, Age 25, Price 16 million",
  "Marcus Rashford, Age 29, Price 14 million",
  "Karim Adeyemi, Age 24, Price 14 million",
  "Victor Osimhen, Age 27, Price 20 million",
  "Jude Bellingham, Age 23, Price 28 million",
  "Pedri, Age 24, Price 26 million",
  "Rodri, Age 30, Price 24 million",
  "Fermín López, Age 23, Price 18 million",
  "Vitinha, Age 26, Price 20 million",
  "João Neves, Age 22, Price 18 million",
  "Federico Valverde, Age 28, Price 24 million",
  "Declan Rice, Age 27, Price 22 million",
  "Martin Ødegaard, Age 28, Price 20 million",
  "Cole Palmer, Age 24, Price 24 million",
  "Jamal Musiala, Age 23, Price 26 million",
  "Florian Wirtz, Age 23, Price 26 million",
  "Dani Olmo, Age 28, Price 16 million",
  "Gavi, Age 22, Price 18 million",
  "Marc Bernal, Age 19, Price 12 million",
  "Frenkie de Jong, Age 29, Price 16 million",
  "Pau Cubarsí, Age 19, Price 22 million",
  "Gabriel Magalhães, Age 29, Price 20 million",
  "Achraf Hakimi, Age 28, Price 20 million",
  "Nuno Mendes, Age 24, Price 18 million",
  "Alessandro Bastoni, Age 27, Price 20 million",
  "Jules Koundé, Age 28, Price 18 million",
  "Castello Lukeba, Age 24, Price 15 million",
  "Micky van de Ven, Age 25, Price 16 million",
  "Willian Pacho, Age 25, Price 16 million",
  "Federico Dimarco, Age 29, Price 16 million",
  "Virgil van Dijk, Age 35, Price 12 million",
  "Alejandro Balde, Age 23, Price 15 million",
  "Joan García, Age 25, Price 18 million",
  "Thibaut Courtois, Age 34, Price 15 million",
  "David Raya, Age 31, Price 15 million",
  "Gianluigi Donnarumma, Age 27, Price 18 million",
  "Unai Simón, Age 29, Price 14 million",
  "Luis Díaz, Age 29, Price 18 million",
  "Omar Marmoush, Age 27, Price 20 million",
  "Bradley Barcola, Age 24, Price 20 million",
  "Savinho, Age 22, Price 18 million",
  "Jeremy Doku, Age 24, Price 18 million",
  "Jarrod Bowen, Age 30, Price 15 million",
  "Antoine Griezmann, Age 35, Price 12 million",
  "Heung-min Son, Age 34, Price 14 million",
  "Marcus Thuram, Age 29, Price 18 million",
  "Ademola Lookman, Age 29, Price 18 million",
  "Bryan Mbeumo, Age 27, Price 18 million",
  "Matheus Cunha, Age 27, Price 18 million",
  "Ollie Watkins, Age 30, Price 16 million",
  "Dominic Solanke, Age 29, Price 16 million",
  "Jhon Durán, Age 23, Price 18 million",
  "Samu Aghehowa, Age 22, Price 18 million",
  "Jonathan David, Age 26, Price 18 million",
  "Randal Kolo Muani, Age 28, Price 15 million",
  "Gonçalo Ramos, Age 25, Price 16 million",
  "Santiago Giménez, Age 25, Price 16 million",
  "Nicolò Barella, Age 29, Price 22 million",
  "Enzo Fernández, Age 25, Price 20 million",
  "Dominik Szoboszlai, Age 26, Price 20 million",
  "Ryan Gravenberch, Age 24, Price 20 million",
  "Tijjani Reijnders, Age 28, Price 18 million",
  "Hakan Çalhanoğlu, Age 32, Price 15 million",
  "Bruno Fernandes, Age 32, Price 18 million",
  "Bernardo Silva, Age 32, Price 16 million",
  "Kevin De Bruyne, Age 35, Price 14 million",
  "Xavi Simons, Age 23, Price 22 million",
  "Morgan Rogers, Age 24, Price 18 million",
  "Eberechi Eze, Age 28, Price 18 million",
  "Álex Baena, Age 25, Price 18 million",
  "Martin Zubimendi, Age 27, Price 20 million",
  "Sandro Tonali, Age 26, Price 18 million",
  "Warren Zaïre-Emery, Age 20, Price 20 million",
  "Kobbie Mainoo, Age 21, Price 18 million",
  "Adam Wharton, Age 22, Price 18 million",
  "Rúben Dias, Age 29, Price 20 million",
  "Antonio Rüdiger, Age 33, Price 14 million",
  "Éder Militão, Age 28, Price 18 million",
  "Ronald Araújo, Age 27, Price 18 million",
  "Ibrahima Konaté, Age 27, Price 18 million",
  "Trent Alexander-Arnold, Age 28, Price 22 million",
  "Theo Hernández, Age 29, Price 18 million",
  "Alphonso Davies, Age 26, Price 20 million",
  "Jeremie Frimpong, Age 26, Price 18 million",
  "Emiliano Martínez, Age 34, Price 15 million",
  "Mike Maignan, Age 31, Price 16 million",
  "Gregor Kobel, Age 29, Price 16 million"
];

let pool = [...INITIAL_PLAYERS];

const display = document.getElementById("player-display");
const statusBanner = document.getElementById("status-banner");
const drawBtn = document.getElementById("draw-btn");
const skipBtn = document.getElementById("skip-btn");
const resetBtn = document.getElementById("reset-btn");

const bidDisplay = document.getElementById("bid-display");
const bidP1Btn = document.getElementById("bid-p1-btn");
const bidP2Btn = document.getElementById("bid-p2-btn");

let p1Cash = 250;
let p2Cash = 250;
let p1Count = 0;
let p2Count = 0;

const p1CashEl = document.getElementById("p1-cash");
const p2CashEl = document.getElementById("p2-cash");
const p1HeaderEl = document.getElementById("p1-header");
const p2HeaderEl = document.getElementById("p2-header");

const buyP1Btn = document.getElementById("buy-p1-btn");
const buyP2Btn = document.getElementById("buy-p2-btn");

const p1TeamEl = document.getElementById("p1-team");
const p2TeamEl = document.getElementById("p2-team");

let currentPlayer = null;
let currentBid = 0;
let highestBidder = null;

function getPrice(playerText) {
  const match = playerText.match(/Price (\d+) million/);
  return match ? Number(match[1]) : 0;
}

function isDraftComplete() {
  return (p1Count >= MAX_SQUAD_SIZE && p2Count >= MAX_SQUAD_SIZE) || (pool.length === 0 && !currentPlayer);
}

function updateUI() {
  p1CashEl.textContent = `Player 1 Cash: $${p1Cash}M`;
  p2CashEl.textContent = `Player 2 Cash: $${p2Cash}M`;
  p1HeaderEl.textContent = `Player 1 Squad (${p1Count}/${MAX_SQUAD_SIZE})`;
  p2HeaderEl.textContent = `Player 2 Squad (${p2Count}/${MAX_SQUAD_SIZE})`;

  if (!currentPlayer) {
    bidDisplay.textContent = "Current Bid: $0M (No bidder)";
  } else {
    const bidderText = highestBidder ? `Player ${highestBidder}` : "No bidder";
    bidDisplay.textContent = `Current Bid: $${currentBid}M (${bidderText})`;
  }

  const draftDone = isDraftComplete();
  if (draftDone) {
    statusBanner.textContent = "Draft Complete! Both squads are ready.";
  } else {
    statusBanner.textContent = `Draft in progress — ${pool.length} players left in pool.`;
  }

  const hasLot = Boolean(currentPlayer) && !draftDone;
  drawBtn.disabled = Boolean(currentPlayer) || draftDone || pool.length === 0;
  skipBtn.disabled = !hasLot;

  const p1NextBid = highestBidder === null ? currentBid : currentBid + BID_INCREMENT;
  const p2NextBid = highestBidder === null ? currentBid : currentBid + BID_INCREMENT;

  bidP1Btn.disabled = !hasLot || p1Count >= MAX_SQUAD_SIZE || highestBidder === 1 || p1Cash < p1NextBid;
  bidP2Btn.disabled = !hasLot || p2Count >= MAX_SQUAD_SIZE || highestBidder === 2 || p2Cash < p2NextBid;

  const canBuyP1 = hasLot && p1Count < MAX_SQUAD_SIZE && p1Cash >= currentBid && (highestBidder === 1 || highestBidder === null);
  const canBuyP2 = hasLot && p2Count < MAX_SQUAD_SIZE && p2Cash >= currentBid && (highestBidder === 2 || highestBidder === null);

  buyP1Btn.disabled = !canBuyP1;
  buyP2Btn.disabled = !canBuyP2;
}

function clearLot(message) {
  currentPlayer = null;
  currentBid = 0;
  highestBidder = null;
  display.textContent = message;
  updateUI();
}

function placeBid(playerNum) {
  if (!currentPlayer || highestBidder === playerNum) return;

  const nextBid = highestBidder === null ? currentBid : currentBid + BID_INCREMENT;
  const cash = playerNum === 1 ? p1Cash : p2Cash;
  if (cash < nextBid) return;

  currentBid = nextBid;
  highestBidder = playerNum;
  updateUI();
}

function buyPlayer(playerNum) {
  if (!currentPlayer) return;
  if (highestBidder !== null && highestBidder !== playerNum) return;

  const price = currentBid;
  if (playerNum === 1) {
    if (p1Count >= MAX_SQUAD_SIZE || p1Cash < price) return;
    p1Cash -= price;
    p1Count += 1;
    const li = document.createElement("li");
    li.textContent = `${currentPlayer} ($${price}M)`;
    p1TeamEl.appendChild(li);
  } else {
    if (p2Count >= MAX_SQUAD_SIZE || p2Cash < price) return;
    p2Cash -= price;
    p2Count += 1;
    const li = document.createElement("li");
    li.textContent = `${currentPlayer} ($${price}M)`;
    p2TeamEl.appendChild(li);
  }

  clearLot(`Sold to Player ${playerNum} for $${price}M! Draw the next player.`);
}

drawBtn.addEventListener("click", () => {
  if (isDraftComplete() || pool.length === 0) {
    clearLot("Draft complete — no more draws.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  const [drawn] = pool.splice(randomIndex, 1);
  currentPlayer = drawn;
  currentBid = getPrice(currentPlayer);
  highestBidder = null;
  display.textContent = currentPlayer;
  updateUI();
});

skipBtn.addEventListener("click", () => {
  if (!currentPlayer) return;
  clearLot("Player passed. Draw the next player.");
});

resetBtn.addEventListener("click", () => {
  pool = [...INITIAL_PLAYERS];
  p1Cash = 250;
  p2Cash = 250;
  p1Count = 0;
  p2Count = 0;
  p1TeamEl.innerHTML = "";
  p2TeamEl.innerHTML = "";
  clearLot("Auction reset! Click the button to display a player.");
});

bidP1Btn.addEventListener("click", () => placeBid(1));
bidP2Btn.addEventListener("click", () => placeBid(2));
buyP1Btn.addEventListener("click", () => buyPlayer(1));
buyP2Btn.addEventListener("click", () => buyPlayer(2));

updateUI();
