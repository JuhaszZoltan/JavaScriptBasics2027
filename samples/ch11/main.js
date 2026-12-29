// A 11. fejezet végállapota: rekordtábla szerverről. Az oldal és az események

import { addRecord, deleteRecord, getRecords } from "./api.js";

const recordsBody = document.querySelector("#records");
const template = document.querySelector("#row-template");
const loading = document.querySelector("#loading");
const errorBox = document.querySelector("#error");
const form = document.querySelector("#record-form");

// A sablon másolata, kitöltve
function createRow(record) {
  const row = template.content.cloneNode(true).querySelector("tr");
  row.querySelector(".name").textContent = record.name;
  row.querySelector(".machine").textContent = record.machine;
  row.querySelector(".score").textContent = record.score.toLocaleString("hu-HU");
  row.querySelector("button").addEventListener("click", () => run(() => deleteRecord(record.id)));
  return row;
}

// Mindig a szerveren lévő állapotot mutatjuk
async function refresh() {
  const records = await getRecords();
  recordsBody.replaceChildren(...records.map(createRow));
}

// Minden művelet ezen megy át: betöltésjelző, frissítés, hibaüzenet
async function run(action) {
  errorBox.hidden = true;
  loading.hidden = false;
  try {
    await action();
    await refresh();
    return true;
  } catch (error) {
    // TypeError: a kérés el sem jutott a szerverig
    errorBox.textContent = error instanceof TypeError ? "A szerver nem érhető el. Elindítottad?" : error.message;
    errorBox.hidden = false;
    return false;
  } finally {
    loading.hidden = true;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const saved = await run(() => addRecord({ ...data, score: Number(data.score) }));
  // Hiba esetén a beírt adatok megmaradnak
  if (saved) {
    form.reset();
  }
});

// Az első betöltés: nincs külön művelet, csak frissítés
run(async () => {});
