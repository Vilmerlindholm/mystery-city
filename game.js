const cities = [
  { city: "Amsterdam", country: "Netherlands", lat: 52.37, lon: 4.90, coastal: true, europe: true, euro: true, germanBorder: true, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Athens", country: "Greece", lat: 37.98, lon: 23.73, coastal: true, europe: true, euro: true, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Bangkok", country: "Thailand", lat: 13.76, lon: 100.50, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Berlin", country: "Germany", lat: 52.52, lon: 13.40, coastal: false, europe: true, euro: true, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Brasília", country: "Brazil", lat: -15.79, lon: -47.88, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Brussels", country: "Belgium", lat: 50.85, lon: 4.35, coastal: false, europe: true, euro: true, germanBorder: true, frenchBorder: true, russianBorder: false, popOver10m: true },
  { city: "Budapest", country: "Hungary", lat: 47.50, lon: 19.04, coastal: false, europe: true, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: false },
  { city: "Buenos Aires", country: "Argentina", lat: -34.60, lon: -58.38, coastal: true, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Cairo", country: "Egypt", lat: 30.04, lon: 31.24, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Copenhagen", country: "Denmark", lat: 55.68, lon: 12.57, coastal: true, europe: true, euro: false, germanBorder: true, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Dublin", country: "Ireland", lat: 53.35, lon: -6.26, coastal: true, europe: true, euro: true, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Helsinki", country: "Finland", lat: 60.17, lon: 24.94, coastal: true, europe: true, euro: true, germanBorder: false, frenchBorder: false, russianBorder: true, popOver10m: true },
  { city: "Lisbon", country: "Portugal", lat: 38.72, lon: -9.14, coastal: true, europe: true, euro: true, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Madrid", country: "Spain", lat: 40.42, lon: -3.70, coastal: false, europe: true, euro: true, germanBorder: false, frenchBorder: true, russianBorder: false, popOver10m: true },
  { city: "Mexico City", country: "Mexico", lat: 19.43, lon: -99.13, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Nairobi", country: "Kenya", lat: -1.29, lon: 36.82, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "New Delhi", country: "India", lat: 28.61, lon: 77.21, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Oslo", country: "Norway", lat: 59.91, lon: 10.75, coastal: true, europe: true, euro: false, germanBorder: false, frenchBorder: false, russianBorder: true, popOver10m: true },
  { city: "Ottawa", country: "Canada", lat: 45.42, lon: -75.70, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Paris", country: "France", lat: 48.86, lon: 2.35, coastal: false, europe: true, euro: true, germanBorder: true, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Prague", country: "Czechia", lat: 50.08, lon: 14.44, coastal: false, europe: true, euro: false, germanBorder: true, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Reykjavík", country: "Iceland", lat: 64.15, lon: -21.94, coastal: true, europe: true, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: false },
  { city: "Rome", country: "Italy", lat: 41.90, lon: 12.50, coastal: false, europe: true, euro: true, germanBorder: false, frenchBorder: true, russianBorder: false, popOver10m: true },
  { city: "Seoul", country: "South Korea", lat: 37.57, lon: 126.98, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Sofia", country: "Bulgaria", lat: 42.70, lon: 23.32, coastal: false, europe: true, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: false },
  { city: "Stockholm", country: "Sweden", lat: 59.33, lon: 18.07, coastal: true, europe: true, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Tokyo", country: "Japan", lat: 35.68, lon: 139.69, coastal: true, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Vienna", country: "Austria", lat: 48.21, lon: 16.37, coastal: false, europe: true, euro: true, germanBorder: true, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Warsaw", country: "Poland", lat: 52.23, lon: 21.01, coastal: false, europe: true, euro: false, germanBorder: true, frenchBorder: false, russianBorder: true, popOver10m: true },
  { city: "Washington, D.C.", country: "United States", lat: 38.91, lon: -77.04, coastal: false, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: true },
  { city: "Wellington", country: "New Zealand", lat: -41.29, lon: 174.78, coastal: true, europe: false, euro: false, germanBorder: false, frenchBorder: false, russianBorder: false, popOver10m: false },
];

const questionBank = [
  { id: "coastal", text: "Is the city on a coast?", test: city => city.coastal },
  { id: "north40", text: "Is it north of 40°N?", test: city => city.lat > 40 },
  { id: "north45", text: "Is it north of 45°N?", test: city => city.lat > 45 },
  { id: "north50", text: "Is it north of 50°N?", test: city => city.lat > 50 },
  { id: "north60", text: "Is it north of 60°N?", test: city => city.lat > 60 },
  { id: "east15", text: "Is it east of 15°E?", test: city => city.lon > 15 },
  { id: "east50", text: "Is it east of 50°E?", test: city => city.lon > 50 },
  { id: "east100", text: "Is it east of 100°E?", test: city => city.lon > 100 },
  { id: "west0", text: "Is it west of the Prime Meridian?", test: city => city.lon < 0 },
  { id: "south0", text: "Is it south of the Equator?", test: city => city.lat < 0 },
  { id: "europe", text: "Is it in Europe?", test: city => city.europe },
  { id: "asia", text: "Is it in Asia?", test: city => city.lat > -10 && city.lon > 60 && city.lon < 150 },
  { id: "africa", text: "Is it in Africa?", test: city => city.lat > -35 && city.lat < 37 && city.lon > -18 && city.lon < 52 },
  { id: "americas", text: "Is it in the Americas?", test: city => city.lon < -30 },
  { id: "euro", text: "Does the country use the euro?", test: city => city.euro },
  { id: "germany", text: "Does its country border Germany?", test: city => city.germanBorder },
  { id: "france", text: "Does its country border France?", test: city => city.frenchBorder },
  { id: "russia", text: "Does its country border Russia?", test: city => city.russianBorder },
  { id: "pop10", text: "Does its country have over 10 million people?", test: city => city.popOver10m },
  { id: "lat20", text: "Is it between 20°N and 50°N?", test: city => city.lat >= 20 && city.lat <= 50 },
  { id: "lon0to30", text: "Is it between 0°E and 30°E?", test: city => city.lon >= 0 && city.lon <= 30 },
  { id: "island", text: "Is it in an island country?", test: city => ["Ireland", "Iceland", "Japan", "New Zealand"].includes(city.country) },
];

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = "mystery-city-state-v1";
const dateKey = new Date().toISOString().slice(0, 10);
const state = readState();
let mode = "daily";
let session = getSession("daily");
let lastAnswer = null;

function readState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (stored.date !== dateKey) {
      return { date: dateKey, daily: null, practice: null, streak: stored.streak || 0, lastWinDate: stored.lastWinDate || null };
    }
    return stored;
  } catch (error) {
    console.warn("Could not read saved game state.", error);
    return { date: dateKey, daily: null, practice: null, streak: 0, lastWinDate: null };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save game state.", error);
  }
}

function hashString(value) {
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

function dailyCity() {
  return cities[hashString(dateKey) % cities.length];
}

function freshSession(target, practice = false) {
  return { target: target.city, asked: [], guesses: [], solved: false, won: false, practice };
}

function getSession(which) {
  if (which === "daily") {
    if (!state.daily) state.daily = freshSession(dailyCity());
    if (state.daily.date !== dateKey) {
      state.daily = freshSession(dailyCity());
      state.daily.date = dateKey;
    }
    return state.daily;
  }
  if (!state.practice) {
    const options = cities.filter(city => city.city !== dailyCity().city);
    state.practice = freshSession(options[Math.floor(Math.random() * options.length)], true);
  }
  return state.practice;
}

function candidateCities() {
  let remaining = cities.slice();
  for (const answer of session.asked) {
    const question = questionBank.find(item => item.id === answer.id);
    remaining = remaining.filter(city => question.test(city) === answer.yes);
  }
  return remaining.filter(city => city.city === session.target || !session.guesses.includes(city.city));
}

function availableQuestions() {
  return questionBank.filter(question => !session.asked.some(answer => answer.id === question.id))
    .map(question => {
      const yes = candidateCities().filter(city => question.test(city)).length;
      const no = candidateCities().length - yes;
      return { ...question, yes, no, score: Math.min(yes, no) };
    })
    .filter(question => question.yes > 0 && question.no > 0)
    .sort((a, b) => b.score - a.score || a.text.localeCompare(b.text));
}

function askQuestion(id) {
  if (session.solved) return;
  const question = questionBank.find(item => item.id === id);
  if (!question || session.asked.some(answer => answer.id === id)) return;
  const yes = question.test(cities.find(city => city.city === session.target));
  session.asked.push({ id, yes });
  lastAnswer = { question, yes };
  saveState();
  render();
}

function submitGuess() {
  if (session.solved) return;
  const input = $("#city-guess");
  const guess = input.value.trim().toLocaleLowerCase();
  const city = cities.find(item => item.city.toLocaleLowerCase() === guess);
  const feedback = $("#guess-feedback");
  if (!city) {
    feedback.textContent = "Choose a city from the list to make a guess.";
    return;
  }
  if (session.guesses.includes(city.city)) {
    feedback.textContent = "You've already tried that city.";
    return;
  }
  session.guesses.push(city.city);
  if (city.city === session.target) {
    session.solved = true;
    session.won = true;
    updateStreak();
    feedback.textContent = "";
  } else {
    feedback.textContent = `${city.city} isn't it. Keep narrowing it down.`;
  }
  input.value = "";
  saveState();
  render();
}

function updateStreak() {
  if (session.practice || state.lastWinDate === dateKey) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak = state.lastWinDate === yesterday ? state.streak + 1 : 1;
  state.lastWinDate = dateKey;
}

function renderCandidates(remaining) {
  $("#candidate-count").textContent = remaining.length;
  $("#candidate-progress").style.width = `${remaining.length / cities.length * 100}%`;
  $("#candidate-summary-text").textContent = remaining.length === cities.length
    ? "All cities are still in play."
    : `${cities.length - remaining.length} ruled out so far.`;
  $("#candidate-list").innerHTML = remaining.map((city, index) => `
    <div class="candidate-item">
      <span class="candidate-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="candidate-city">${city.city}</span>
      <span class="candidate-country">${city.country}</span>
    </div>`).join("");
}

function renderQuestions() {
  const options = availableQuestions();
  const best = options[0];
  const suggestion = $("#suggested-question");
  $("#suggested-wrap").classList.toggle("hidden", !best || session.solved);
  if (best) {
    suggestion.textContent = best.text;
    suggestion.disabled = session.solved;
    suggestion.onclick = () => askQuestion(best.id);
    $("#split-label").textContent = `(${best.yes} / ${best.no} split)`;
  }
  const otherQuestions = options.filter(question => question.id !== best?.id);
  $("#available-count").textContent = `${options.length} AVAILABLE`;
  $("#question-list").innerHTML = otherQuestions.map(question => `
    <button class="question-option" data-question="${question.id}" ${session.solved ? "disabled" : ""}>${question.text}</button>`).join("");
  $("#question-list").querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => askQuestion(button.dataset.question));
  });
  $("#question-list").classList.toggle("hidden", session.solved || otherQuestions.length === 0);
  const answerCard = $("#answer-card");
  if (lastAnswer && !session.solved) {
    answerCard.classList.remove("hidden");
    $("#answer-icon").textContent = lastAnswer.yes ? "✓" : "×";
    $("#answer-label").textContent = "THE ANSWER IS";
    $("#answer-text").textContent = `${lastAnswer.yes ? "Yes" : "No"} — ${lastAnswer.question.text.toLowerCase()}`;
    $("#answer-remaining").textContent = `${candidateCities().length} LEFT`;
  } else if (session.asked.length && !session.solved) {
    const answer = session.asked.at(-1);
    const question = questionBank.find(item => item.id === answer.id);
    lastAnswer = { question, yes: answer.yes };
    answerCard.classList.remove("hidden");
    $("#answer-icon").textContent = answer.yes ? "✓" : "×";
    $("#answer-label").textContent = "THE ANSWER IS";
    $("#answer-text").textContent = `${answer.yes ? "Yes" : "No"} — ${question.text.toLowerCase()}`;
    $("#answer-remaining").textContent = `${candidateCities().length} LEFT`;
  } else {
    answerCard.classList.add("hidden");
  }
}

function renderWin() {
  const won = session.won;
  $("#guess-section").classList.toggle("hidden", won);
  $("#win-card").classList.toggle("hidden", !won);
  if (won) {
    const target = cities.find(city => city.city === session.target);
    $("#win-city").textContent = target.city;
    $("#win-detail").textContent = `${target.country} · Found in ${session.asked.length} ${session.asked.length === 1 ? "question" : "questions"}${session.guesses.length > 1 ? ` and ${session.guesses.length - 1} wrong ${session.guesses.length - 1 === 1 ? "guess" : "guesses"}` : ""}.`;
    $("#new-game-button").classList.toggle("hidden", !session.practice);
  }
}

function render() {
  const remaining = candidateCities();
  renderCandidates(remaining);
  renderQuestions();
  renderWin();
  $("#question-count").textContent = String(session.asked.length).padStart(2, "0");
  $("#streak-count").textContent = state.streak || 0;
  $("#puzzle-label").textContent = mode === "daily" ? "TODAY'S PUZZLE" : "PRACTICE ROUND";
  $("#daily-tab").classList.toggle("active", mode === "daily");
  $("#practice-tab").classList.toggle("active", mode === "practice");
  $("#daily-tab").setAttribute("aria-selected", String(mode === "daily"));
  $("#practice-tab").setAttribute("aria-selected", String(mode === "practice"));
  $("#city-options").innerHTML = cities.map(city => `<option value="${city.city}"></option>`).join("");
  $("#guess-feedback").textContent = session.won ? "" : $("#guess-feedback").textContent;
  if (session.solved && !session.won) {
    $("#guess-section").classList.add("hidden");
  }
  if (session.solved && !session.won) {
    $("#win-card").classList.remove("hidden");
    $("#win-city").textContent = session.target;
    const target = cities.find(city => city.city === session.target);
    $("#win-detail").textContent = `${target.country} · Today's answer. Better luck on the next one.`;
    $("#share-button").classList.add("hidden");
  } else {
    $("#share-button").classList.remove("hidden");
  }
}

function setMode(nextMode) {
  mode = nextMode;
  session = getSession(mode);
  lastAnswer = null;
  render();
}

async function shareResult() {
  const scoreGrid = session.asked.map(answer => answer.yes ? "🟩" : "⬜").join("");
  const score = `Mystery City ${dateKey} · ${session.asked.length} questions\n${scoreGrid || "No questions needed"}\nPlay: ${location.href}`;
  try {
    await navigator.clipboard.writeText(score);
    $("#share-button").innerHTML = "<span>✓</span> COPIED TO CLIPBOARD";
    window.setTimeout(() => {
      $("#share-button").innerHTML = "<span>▧</span> SHARE YOUR RESULT";
    }, 1800);
  } catch (error) {
    window.prompt("Copy your result:", score);
  }
}

function newPractice() {
  const options = cities.filter(city => city.city !== session.target);
  state.practice = freshSession(options[Math.floor(Math.random() * options.length)], true);
  session = state.practice;
  lastAnswer = null;
  $("#guess-feedback").textContent = "";
  saveState();
  render();
}

$("#daily-tab").addEventListener("click", () => setMode("daily"));
$("#practice-tab").addEventListener("click", () => setMode("practice"));
$("#guess-button").addEventListener("click", submitGuess);
$("#city-guess").addEventListener("keydown", event => {
  if (event.key === "Enter") submitGuess();
});
$("#share-button").addEventListener("click", shareResult);
$("#new-game-button").addEventListener("click", newPractice);
$("#help-button").addEventListener("click", () => $("#help-dialog").showModal());
$("#close-help").addEventListener("click", () => $("#help-dialog").close());
$("#got-it").addEventListener("click", () => $("#help-dialog").close());
$("#puzzle-date").textContent = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date());
render();
