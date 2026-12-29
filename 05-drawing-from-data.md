# 5. Az oldal kirajzolása adatokból

| | |
|---|---|
| **Témakör** | elemek keresése, létrehozása, cseréje; `textContent`, `innerHTML`; egy `render` függvény |
| **Előfeltétel** | 4. fejezet; az alapjegyzet 18. fejezete: `querySelector`, `addEventListener` |
| **Törzsfeladatok** | 5.1–5.4. |
| **Becsült idő** | 2 × 90 perc |
| **Mintakód** | [`samples/ch05`](samples/ch05) |

A böngésző az oldalt faként tárolja: ez a **DOM** (az alapjegyzet 4. fejezete). Most ezt a fát fogod JavaScripttel átalakítani. Elkészül a Pixelpince **rekordtáblája**: a sorokat egy tömbből rajzolja ki, és lehet benne keresni, szűrni.

![A rekordtábla, a keresőmezőben „li”: egyetlen sor látszik](img/ch05.png)

## 5.1. Elemek elérése

> **Új elem: keresés és módosítás**
>
> | Kód | Mit csinál? |
> |---|---|
> | `document.querySelector("…")` | az **első** elem, amelyre a CSS-szelektor illik, vagy `null` |
> | `document.querySelectorAll("…")` | az összes; `for … of`-fal járható be |
> | `document.getElementById("cup")` | azonosító alapján, kettőskereszt nélkül |
> | `elem.textContent` | a szövege |
> | `elem.innerHTML` | a benne lévő HTML |
> | `elem.classList.add("x")`, `.remove`, `.toggle`, `.contains` | osztályok |
> | `elem.hidden = true` | elrejti |
> | `elem.style.width = "50%"` | soron belüli stílus; csak ha az érték számításból jön |
> | `elem.getAttribute("href")`, `.setAttribute(…)` | attribútumok |
> | `elem.dataset.id` | a `data-id` attribútum értéke |
> | `elem.parentElement`, `.children`, `.nextElementSibling` | mozgás a fában |

> **Tipikus hiba: felhasználói szöveg az `innerHTML`-ben**
>
> Ha valaki névnek ezt írja be: `<img src="x" onerror="alert('Feltörtelek')">`, az `innerHTML` **lefuttatja**. Ez az **XSS** (cross-site scripting), a leggyakoribb webes sebezhetőségek egyike. A `textContent` szövegként írja ki, bármi van benne.
>
> Szabály: ami a látogatótól vagy szervertől jön, az `textContent`-be kerül.

## 5.2. Az oldal váza

A szokásos Bootstrap-oldal (az alapjegyzet 15.2. része), a `<head>` végén a programmal: `<script src="script.js" defer></script>`. A `<main>` tartalma egy `<h1>`, alatta két mező, `search` és `machine` azonosítóval, majd a táblázat. A mezőket másold a mintából ([`samples/ch05/index.html`, 19–31. sor](samples/ch05/index.html#L19-L31)), a táblázat:

```html
<table class="table table-striped align-middle">
  <thead>
    <tr>
      <th>Név</th>
      <th>Gép</th>
      <th class="text-end">Pont</th>
      <th></th>
    </tr>
  </thead>
  <tbody id="records"></tbody>
</table>
<p id="summary" class="text-body-secondary"></p>
```

A táblázat törzse **üres**: a sorokat a program teszi bele.

## 5.3. Sorok a tömbből

**Cél:** minden rekordból egy sor.

```js
const defaultRecords = [
  { id: 1, name: "Zsófi", machine: "Labi 8", score: 31400 },
  { id: 2, name: "Bence", machine: "Űrkapitány", score: 29850 },
  { id: 3, name: "Áron", machine: "Neon Rali", score: 27200 },
  { id: 4, name: "Lili", machine: "Labi 8", score: 24900 },
];
```

Alá a négy elem, amellyel a program dolgozik, és a lista, amely változni fog:

```js
const recordsBody = document.querySelector("#records");
const summary = document.querySelector("#summary");
const searchInput = document.querySelector("#search");
const machineSelect = document.querySelector("#machine");
```

```js
let records = defaultRecords;
```

A sorok készítője:

```js
function createRow(record) {
  const row = document.createElement("tr");

  const nameCell = document.createElement("td");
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
  button.dataset.id = record.id;
  buttonCell.append(button);

  row.append(nameCell, machineCell, scoreCell, buttonCell);
  return row;
}
```

> **Új elem: elemek létrehozása**
>
> | Kód | Mit csinál? |
> |---|---|
> | `document.createElement("tr")` | új elem, egyelőre **sehol** sincs az oldalon |
> | `szülő.append(a, b)` | a végére teszi |
> | `szülő.prepend(a)`, `elem.before(b)`, `elem.after(b)` | az elejére, elé, mögé |
> | `elem.remove()` | leveszi |
> | `szülő.replaceChildren(…)` | mindent kicserél; üresen hívva kiürít |
> | `new Option("felirat", "érték")` | egy `<option>` a legördülő listához |
>
> A `toLocaleString("hu-HU")` magyar szokás szerint, ezres tagolással írja ki a számot.

A `button.dataset.id = record.id` a gombra írja a rekord azonosítóját. A HTML-ben ez `data-id="1"` alakban látszik, és később innen tudjuk, melyik sorhoz tartozik.

## 5.4. Egy függvény, amely mindent kirajzol

**Cél:** keresés és szűrés.

```js
function render() {
  const search = searchInput.value.trim().toLowerCase();
  const machine = machineSelect.value;

  const visible = records
    .filter((record) => record.name.toLowerCase().includes(search))
    .filter((record) => machine === "" || record.machine === machine)
    .toSorted((a, b) => b.score - a.score);

  recordsBody.replaceChildren(...visible.map(createRow));
  summary.textContent = `${visible.length} / ${records.length} rekord látszik.`;
}
```

**Működés:**

1. Kiolvassa a két mező értékét.
2. A tömbből kiválogatja, ami megfelel, és pontszám szerint csökkenő sorba teszi. Az eredeti tömb nem változik.
3. Minden rekordból sort készít, és a régi sorokat egyszerre kicseréli.
4. Kiírja, hány látszik.

> **Jó tudni: az adat az első**
>
> Az oldal mindig a `records` tömb **képe**. Ha változik valami, a tömböt módosítod, és újra kirajzolod az egészet, nem az oldalon javítgatsz. Így nem fordulhat elő, hogy mást mutat az oldal, mint ami az adatokban van. Az Angular és a React is ezen az elven működik, csak ott a `render()` hívása a keretrendszer dolga.

A gépek nevét is az adatokból gyűjti ki, ismétlődés nélkül:

```js
function fillMachines() {
  const names = new Set(records.map((record) => record.machine));
  for (const name of names) {
    machineSelect.append(new Option(name, name));
  }
}
```

Eddig csak függvényeket írtál, egyik sem futott le. A fájl **végére** kerül a két hívás, amely elindítja az oldalt:

```js
fillMachines();
render();
```

Látszik mind a négy sor, de a keresőmező még néma. Két sor kell hozzá, a két hívás elé:

```js
searchInput.addEventListener("input", render);
machineSelect.addEventListener("change", render);
```

A `render` után **nincs zárójel**: a függvényt adod át, a böngésző majd meghívja, valahányszor változik a mező. A törlés gombja a következő fejezetben kap szerepet.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Megnyitod az oldalt. | Négy sor, a legtöbb ponttól lefelé. „4 / 4 rekord látszik.” |
| Beírod: `LI`. | Csak Lili marad: a kis- és nagybetű nem számít. |
| A gépnél a „Labi 8”-at választod. | Zsófi és Lili. |

## Mit ír ki?

A HTML: `<ul id="list"><li>egy</li><li class="on">kettő</li></ul>`

```js
const list = document.querySelector("#list");
const item = document.createElement("li");
item.textContent = "<b>három</b>";
list.append(item);
list.querySelector(".on").classList.toggle("on");

console.log(list.children.length);
console.log(list.querySelectorAll(".on").length);
console.log(list.lastElementChild.innerHTML);
```

Gondold végig, aztán futtasd le. A harmadik sor sokakat meglep.

## Gyakorló feladatok

### 5/1. Mit nézzünk ma? ★★☆

**Kapott fájlok:** [`files/05-1-film-list`](files/05-1-film-list): [`index.html`](files/05-1-film-list/index.html), [`data.js`](files/05-1-film-list/data.js)

![Négy filmkártya értékelés szerint csökkenő sorrendben, a két legjobb zöld kerettel](img/t05-1.png)

1. Minden filmből Bootstrap-kártya készül, egy `createCard(film)` függvénnyel.
2. A sorrend értékelés szerint csökkenő, a 8 fölöttiek zöld keretet kapnak.
3. A műfajokból címkék lesznek, akárhány van belőlük.
4. Az összegzésben a filmek száma és az összes idő órában, kerekítve.
5. A „Robotok <3 kávé” címe helyesen jelenik meg. Mi történne `innerHTML`-lel?

### 5/2. Tartalomjegyzék magától ★★☆

**Kapott fájl:** [`files/05-2-reading-time`](files/05-2-reading-time): [`index.html`](files/05-2-reading-time/index.html)

![Cikk a cím alatt szószámmal és olvasási idővel, alatta kattintható tartalomjegyzék](img/t05-2.png)

1. Számold meg a cikk szavait: `szöveg.trim().split(/\s+/)`. A `/\s+/` azt jelenti: bármennyi szóköz vagy sortörés.
2. Percenként 200 szóval számolj, felfelé kerekítve.
3. Minden `h2` kapjon azonosítót (`part-1`, `part-2`…), és készüljön rá mutató link.
4. Írj a cikkbe egy új `h2`-t. A tartalomjegyzékhez hozzá sem kell nyúlnod.

## Összefoglalás

- `querySelector`: megkeres, `createElement`: létrehoz, `append`, `replaceChildren`: a helyére teszi.
- `textContent` biztonságos, `innerHTML` idegen szöveggel nem.
- Az oldal az adatok képe: az adatot módosítod, és újrarajzolsz.
