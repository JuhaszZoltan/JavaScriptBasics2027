// A 6. fejezet végállapota: események, törlés, mentés

// Az adatok: az oldal mindig ennek a tömbnek a képe
const defaultRecords = [
  { id: 1, name: "Zsófi", machine: "Labi 8", score: 31400 },
  { id: 2, name: "Bence", machine: "Űrkapitány", score: 29850 },
  { id: 3, name: "Áron", machine: "Neon Rali", score: 27200 },
  { id: 4, name: "Lili", machine: "Labi 8", score: 24900 },
];

// Az elemek, amelyekkel a program dolgozik
const recordsBody = document.querySelector("#records");
const summary = document.querySelector("#summary");
const searchInput = document.querySelector("#search");
const machineSelect = document.querySelector("#machine");

let records = loadRecords();

// Ha van mentés, onnan indulunk, különben az alaplistából
function loadRecords() {
  const saved = localStorage.getItem("records");
  return saved ? JSON.parse(saved) : defaultRecords;
}

// A localStorage csak szöveget tárol, ezért kell a JSON
function saveRecords() {
  localStorage.setItem("records", JSON.stringify(records));
}

// Egy rekordból egy táblázatsor
function createRow(record) {
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
  // textContent: ha a névben HTML van, akkor is csak szöveg marad
  nameCell.textContent = record.name;

  const machineCell = document.createElement("td");
  machineCell.textContent = record.machine;

  const scoreCell = document.createElement("td");
  scoreCell.className = "text-end";
  scoreCell.textContent = record.score.toLocaleString("hu-HU");

  const buttonCell = document.createElement("td");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-sm btn-outline-danger";
  button.textContent = "Törlés";
  // A gomb megjegyzi, melyik rekordhoz tartozik
  button.dataset.id = record.id;
  buttonCell.append(button);

  row.append(nameCell, machineCell, scoreCell, buttonCell);
  return row;
}

// Szűr, rendez, és a teljes táblát újrarajzolja
function render() {
  const search = searchInput.value.trim().toLowerCase();
  const machine = machineSelect.value;

  const visible = records
    .filter((record) => record.name.toLowerCase().includes(search))
    .filter((record) => machine === "" || record.machine === machine)
    .toSorted((a, b) => b.score - a.score);

  // A régi sorok helyére egyszerre kerülnek az újak
  recordsBody.replaceChildren(...visible.map(createRow));
  summary.textContent = `${visible.length} / ${records.length} rekord látszik.`;
}

// A gépek neve az adatokból, ismétlődés nélkül
function fillMachines() {
  const names = new Set(records.map((record) => record.machine));
  for (const name of names) {
    machineSelect.append(new Option(name, name));
  }
}

// A függvényt adjuk át, ezért nincs utána zárójel
searchInput.addEventListener("input", render);
machineSelect.addEventListener("change", render);

// Egyetlen kezelő az összes, később keletkező gombhoz is
recordsBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  // Nem gombra kattintottak
  if (!button) {
    return;
  }

  if (confirm("Biztosan törlöd a rekordot?")) {
    records = records.filter((record) => record.id !== Number(button.dataset.id));
    saveRecords();
    render();
  }
});

// Indítás
fillMachines();
render();
