// game.js: runs the rounds and sends each answer to the Google Sheet.
// Reads SHEET_URL and ROUNDS from config.js.

// ---------- small helpers ----------

const $ = (id) => document.getElementById(id);

// Fisher-Yates shuffle, returns a new array.
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(screenId) {
  for (const s of document.querySelectorAll(".screen")) s.hidden = s.id !== screenId;
  window.scrollTo(0, 0);
}

// Wait until an image file has loaded, so the timer only starts once all 4 are visible.
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve(img);
    img.src = src;
  });
}

// ---------- player state ----------

const player = {
  id: Math.random().toString(36).slice(2, 10), // random id per play
  name: "",
};
const order = shuffle(ROUNDS);   // each player sees the personalities in a random order
let roundIndex = 0;
let roundStart = 0;
let current = null;              // { round, tiles }
let correctCount = 0;

// ---------- saving ----------

// Sends one row to the Apps Script web app.
// text/plain + no-cors avoids the browser's CORS preflight, which Apps Script can't answer.
function saveAnswer(row) {
  if (!SHEET_URL) {
    console.log("No SHEET_URL set, answer not saved:", row);
    return;
  }
  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(row),
  }).catch((err) => console.warn("Save failed:", err));
}

// ---------- rounds ----------

async function startRound() {
  const round = order[roundIndex];

  // Build the 4 tiles and shuffle their positions.
  const tiles = shuffle([
    ...round.same.map((src) => ({ src, isLookalike: false })),
    { src: round.lookalike, isLookalike: true },
  ]);
  current = { round, tiles };

  $("progress").textContent = `Round ${roundIndex + 1} of ${order.length}`;
  const grid = $("grid");
  grid.innerHTML = "";
  grid.style.visibility = "hidden";

  const images = await Promise.all(tiles.map((t) => loadImage(t.src)));
  images.forEach((img, i) => {
    const btn = document.createElement("button");
    btn.setAttribute("aria-label", `Photo ${i + 1}`);
    img.alt = `Photo ${i + 1}`;
    btn.appendChild(img);
    btn.onclick = () => answer(i);
    grid.appendChild(btn);
  });

  grid.style.visibility = "visible";
  roundStart = performance.now();
}

// position = 0..3 for a photo, or null for "I can't tell".
function answer(position) {
  const timeMs = Math.round(performance.now() - roundStart);
  const { round, tiles } = current;
  const picked = position === null ? null : tiles[position];
  const correct = picked ? picked.isLookalike : false;
  if (correct) correctCount++;

  saveAnswer({
    player_id: player.id,
    player_name: player.name,
    round_no: roundIndex + 1,
    personality: round.id,
    picked_image: picked ? picked.src : "unsure",
    picked_position: position === null ? "" : position + 1,
    lookalike_position: tiles.findIndex((t) => t.isLookalike) + 1,
    correct: correct,
    unsure: position === null,
    time_ms: timeMs,
    device: /Mobi/i.test(navigator.userAgent) ? "mobile" : "desktop",
  });

  roundIndex++;
  if (roundIndex < order.length) {
    startRound();
  } else {
    $("result").textContent = `You spotted ${correctCount} of ${order.length}.`;
    show("done");
  }
}

// ---------- wire up buttons ----------

$("start").onclick = () => {
  player.name = $("name").value.trim().slice(0, 40);
  show("round");
  startRound();
};
$("unsure").onclick = () => answer(null);
