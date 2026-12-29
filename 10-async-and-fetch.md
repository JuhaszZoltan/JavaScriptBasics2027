# 10. Aszinkron kód és `fetch`

| | |
|---|---|
| **Témakör** | Promise, `async`, `await`, `fetch`, JSON-fájl, AJAX |
| **Előfeltétel** | 9. fejezet |
| **Törzsfeladatok** | 10.1–10.2. |
| **Becsült idő** | 90–120 perc |
| **Mintakód** | [`samples/ch10`](samples/ch10) |

Eddig minden azonnal megtörtént. A szerver válaszára viszont várni kell, és közben az oldal nem fagyhat le.

![A gépek listája JSON-fájlból](img/ch10.png)

## 10.1. Ami később történik meg

A JavaScript a hosszú műveletet elindítja, és megy tovább. Figyeld a sorrendet:

```js
console.log("1. rendelek");
setTimeout(() => console.log("3. megjött"), 100);
console.log("2. közben beszélgetek");
```

```text
1. rendelek
2. közben beszélgetek
3. megjött
```

> **Új elem: ígéret (Promise), `async`, `await`**
>
> - A **Promise** egy később elkészülő eredmény: olyan, mint a ruhatári szám. Vagy **teljesül** egy értékkel, vagy **elutasítják** egy hibával.
> - `await ígéret`: „várd meg, és add ide az értéket”. A függvény itt megáll, az oldal nem.
> - `await` csak `async` függvényben (vagy modul legfelső szintjén) állhat. Az `async` függvény mindig Promise-t ad vissza.
> - Az elutasított Promise az `await`-nél **kivételt** dob: ugyanúgy `try`–`catch` kezeli.

A következő kódban függvényen kívül is van `await`. Ehhez a `<script>`-re `type="module"` kell; a konzolba beírva anélkül is működik.

```js
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function order() {
  console.log("rendelés");
  await wait(50);
  return "málnaszörp";
}

const drink = await order();
console.log(drink);

const both = await Promise.all([order(), order()]);
console.log(both.length);
```

```text
rendelés
málnaszörp
rendelés
rendelés
2
```

> **Jó tudni: `then`**
>
> Régebbi kódban ezt látod: `order().then((drink) => { … }).catch((error) => { … })`. Ugyanaz, másik írásmóddal. Újat `async`–`await`-tel írj.

## 10.2. Fájl a szerverről

**Cél:** a gépek listája JSON-fájlból.

A `machines.json`:

```json
[
  { "name": "Űrkapitány", "year": 1981, "players": 2 },
  { "name": "Banánugró", "year": 1983, "players": 1 },
  { "name": "Neon Rali", "year": 1986, "players": 2 },
  { "name": "Labi 8", "year": 1984, "players": 1 },
  { "name": "Holdfény", "year": 1979, "players": 1 }
]
```

A `machines.html` a szokásos Bootstrap-oldal, a `<head>`-ben `<script src="machines.js" defer></script>`, a `<main>` tartalma:

```html
<h1>Gépek</h1>
<p id="status">Betöltés…</p>
<ul id="machines" class="list-group"></ul>
```

A `machines.js`:

```js
const statusText = document.querySelector("#status");
const machineList = document.querySelector("#machines");

async function loadMachines() {
  try {
    const response = await fetch("machines.json");
    if (!response.ok) {
      throw new Error(`Hibás válasz: ${response.status}`);
    }

    const machines = await response.json();
    for (const machine of machines) {
      const item = document.createElement("li");
      item.className = "list-group-item";
      item.textContent = `${machine.name} (${machine.year})`;
      machineList.append(item);
    }
    statusText.textContent = `${machines.length} gépünk van.`;
  } catch (error) {
    statusText.textContent = "A gépek listája most nem érhető el.";
    console.error(error);
  }
}

loadMachines();
```

> **Új elem: `fetch`**
>
> - `fetch(cím)`: elküldi a kérést, és Promise-t ad. A `response` a válasz.
> - `response.ok`: igaz, ha a státuszkód 200–299. **A `fetch` a 404-re nem dob kivételt**, csak akkor, ha a szerver el sem érhető. Ezért kell az `if (!response.ok)`.
> - `await response.json()`: a válasz szövege objektummá alakítva. Van `response.text()` is.

Live Serverről futtasd: `file:///` címről a böngésző nem engedi.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Megnyitod az oldalt. | Öt gép, „5 gépünk van.” |
| A *Network* fülön rákattintasz a `machines.json` sorára. | *Status* 200, a *Response* fülön a fájl szövege. |
| A programban átírod a nevet `machine.json`-ra. | „A gépek listája most nem érhető el.”, a *Network* fülön 404. |

> **Háttér: AJAX**
>
> 2005 előtt a legtöbb weboldal minden kattintásra teljesen újratöltődött. Aztán megjelent a Google Maps, amelyet húzni lehetett, és a térkép folyamatosan érkezett. Jesse James Garrett 2005 februárjában nevet adott a mögötte lévő módszernek: AJAX (Asynchronous JavaScript and XML).
>
> A technika nem volt új. A háttérben kérést küldő objektumot, az `XMLHttpRequest` ősét a Microsoft készítette 1999-ben az Internet Explorer 5-höz, a webes Outlook kedvéért. Ma az X, vagyis az XML helyén JSON van, az `XMLHttpRequest` helyén `fetch`, de az „AJAX-hívás” kifejezés megmaradt. (Forrás: [Garrett eredeti cikke](https://web.archive.org/web/20050222032831/http://adaptivepath.com/publications/essays/archives/000385.php).)

> **Jó tudni: így nézett ki az `XMLHttpRequest`**
>
> Régi kódban és a tantervben is találkozol vele. Ugyanaz a kérés, mint fent:
>
> ```js
> const xhr = new XMLHttpRequest();
> xhr.open("GET", "machines.json");
> xhr.addEventListener("load", () => {
>   if (xhr.status === 200) {
>     console.log(JSON.parse(xhr.responseText));
>   }
> });
> xhr.send();
> ```
>
> Újat `fetch`-csel írj: rövidebb, és `await`-tel használható.

## Mit ír ki?

A 2. és a 3. kódot `type="module"`-lal vagy a konzolban próbáld ki.

1. ```js
   async function load() {
     console.log("B");
     await null;
     console.log("D");
   }

   console.log("A");
   load();
   console.log("C");
   ```

2. ```js
   async function fail() {
     throw new Error("nincs net");
   }

   try {
     await fail();
     console.log("siker");
   } catch (error) {
     console.log(error.message);
   } finally {
     console.log("vége");
   }
   ```

3. ```js
   async function getScore() {
     return 100;
   }

   const score = getScore();
   console.log(score instanceof Promise, (await score) + 1);
   ```

## Kapott program

A gépek listája helyett `undefined` jelenik meg a konzolban, hibaüzenet nélkül. Három dolgot kell javítani.

```js
async function show() {
  const response = fetch("machines.json");
  const machines = response.json;
  console.log(machines);
}
show();
```

## Gyakorló feladatok

### 10/1. Napi menü ★★☆

**Kapott fájlok:** [`files/10-1-daily-menu`](files/10-1-daily-menu): [`index.html`](files/10-1-daily-menu/index.html), [`menu.json`](files/10-1-daily-menu/menu.json)

![Legördülő lista a keddi nappal, alatta: Húsmentes nap, gyümölcsleves, túrós csusza](img/t10-1.png)

1. A napok a JSON-fájlból kerülnek a legördülő listába. Induláskor a hétfő látszik.
2. A fájlt csak egyszer töltöd le, napváltáskor nem. A *Network* fülön ellenőrizheted.
3. Húsmentes napon ez külön is megjelenik.
4. Ha a fájl nem érhető el: „Az étlap most nem érhető el. Vigyél szendvicset!”

### 10/2. Közlekedési lámpa ★★☆

**Kapott fájlok:** [`files/10-2-traffic-light`](files/10-2-traffic-light): [`index.html`](files/10-2-traffic-light/index.html), [`style.css`](files/10-2-traffic-light/style.css)

![Jelzőlámpa zölden, alatta: Mehetsz! Még 3 másodperc](img/t10-2.png)

A kapott CSS szerint az a lámpa világít, amelyiken `on` osztály van.

1. Alaphelyzet: piros. Gombnyomásra 1 másodperc múlva piros-sárga, újabb egy múlva zöld.
2. A zöld öt másodpercig tart, visszaszámlálással. Utána egy másodperc sárga, majd megint piros.
3. A 10.1. rész `wait` függvényét használd: a program fentről lefelé olvasható legyen, mint egy recept.
4. Amíg fut, a gomb le van tiltva (`button.disabled = true`). Mi történne nélküle, ha valaki kétszer kattint?

## Összefoglalás

- `await`: megvárja az eredményt, az oldal közben él.
- `fetch`, utána `response.ok`, utána `await response.json()`.
- A `fetch` a 404-re nem dob kivételt, csak ha a szerver el sem érhető.
