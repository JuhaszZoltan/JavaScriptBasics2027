// A 9. fejezet végállapota: hibakezeléssel. Az oldal és az események

// A másik két fájl, amelyre szükség van
import { RecordList } from "./records.js";
import { load } from "./storage.js";

const list = new RecordList(load());
const message = document.querySelector("#message");
const topList = document.querySelector("#top");

// A három legjobb kirajzolása
function render() {
  const items = list.top().map((record) => {
    const item = document.createElement("li");
    item.textContent = `${record.name}: ${record.score} (${record.machine})`;
    return item;
  });
  topList.replaceChildren(...items);
}

document.querySelector("#record-form").addEventListener("submit", (event) => {
  // Az oldal nem töltődik újra
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);

  // A RecordList kivételt dob, ha hibás az adat
  try {
    list.add(data.get("name"), data.get("machine"), Number(data.get("score")));
    message.textContent = `${list.count} rekord van a listán.`;
    form.reset();
    render();
  // A kivétel szövege üzenet lesz az oldalon, a mezők megmaradnak
  } catch (error) {
    message.textContent = error.message;
  }
});

render();
