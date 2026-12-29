# 11. Adatok a szerveren: REST API

| | |
|---|---|
| **Témakör** | HTTP-metódusok, státuszkódok, REST, API-modul, CORS, API-kulcs |
| **Előfeltétel** | 10. fejezet; telepített Node.js |
| **Törzsfeladatok** | 11.1–11.4. |
| **Becsült idő** | 2–3 × 90 perc |
| **Mintakód** | [`samples/ch11`](samples/ch11) |

A rekordtábla eddig csak a te böngésződben létezett. Ha a pult mögött, a kijelzőn és a telefonokon is ugyanazt kell látni, az adatoknak közös helyük kell: egy **szerver**. Ez a fejezet a híd a frontend (Angular) és a backend (ASP.NET Core) jegyzetek felé.

![A rekordtábla szerverről töltve, fölül piros hibaüzenet: a pontszám pozitív egész szám legyen](img/ch11.png)

## 11.1. HTTP és REST

Egy kérésnek **metódusa** is van: mit szeretnél csinálni.

| Metódus | Jelentése | Példa |
|---|---|---|
| `GET` | add ide | `GET /api/records`: mind; `GET /api/records/3`: a hármas |
| `POST` | hozz létre újat | `POST /api/records`, a törzsében az adatokkal |
| `PUT` | cseréld le | `PUT /api/records/3` |
| `DELETE` | töröld | `DELETE /api/records/3` |

> **Új elem: API, REST**
>
> Az **API** (Application Programming Interface) felület programoknak: nem oldalt ad vissza, hanem adatot, többnyire JSON-t. A **REST** egy elterjedt szokásrend hozzá: a cím megmondja, **miről** van szó (`/records/3`), a metódus, hogy **mit** csinálunk vele.

> **Új elem: státuszkód (status code)**
>
> | Kód | Jelentése |
> |---|---|
> | `200` OK, `201` Created, `204` No Content | sikerült; létrejött; sikerült, nincs mit visszaadni |
> | `301`, `302`, `304` | máshol van; nem változott, jó a nálad lévő |
> | `400` Bad Request | hibás adatot küldtél |
> | `401`, `403` | jelentkezz be; nincs hozzá jogod |
> | `404` Not Found | nincs ilyen |
> | `409` Conflict | ütközik a mostani állapottal |
> | `500` | a szerver hibázott |
>
> Az első számjegy a lényeg: 2 jó, 3 átirányítás, 4 a kérés hibás, 5 a szerver hibás.

## 11.2. A gyakorló szerver

**Cél:** fut egy API a gépeden.

1. Telepítsd a Node.js-t a [nodejs.org](https://nodejs.org/en) oldalról (**LTS** változat).
2. A mintakód `server` mappájában ([`samples/server`](samples/server)) nyiss terminált, és indítsd el:

```text
> node server.mjs
A szerver fut: http://localhost:3000/api/records
```

3. Nyisd meg a címet a böngészőben: a négy rekord JSON-ként jelenik meg.
4. Hagyd futni. Leállítása: **Ctrl+C**. Újraindításkor az adatok visszaállnak.

| Kérés | Siker | Hiba |
|---|---|---|
| `GET /api/records`, szűrve: `?machine=Labi+8` | 200, tömb | |
| `GET /api/records/{id}` | 200, objektum | 404 |
| `POST /api/records` | 201, az új rekord azonosítóval | 400, `{ "message": "…" }` |
| `PUT /api/records/{id}` | 200, a módosított rekord | 400, 404 |
| `DELETE /api/records/{id}` | 204, üres | 404 |

A szerver kódja szándékosan rövid, nézz bele. A valódi megfelelőjét az [ASP.NET Core Web API](https://github.com/JuhaszZoltan/AspNetCoreWebApi2026) jegyzetben írod meg.

## 11.3. Az API-modul

**Cél:** egyetlen fájl tudja, hogyan kell a szerverrel beszélni.

Minden kérés egyetlen függvényen megy át:

```js
const baseUrl = "http://localhost:3000/api/records";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new Error(problem?.message ?? `Hibás válasz: ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}
```

Erre épül a három művelet. Az új rekord felvétele:

```js
export function addRecord(record) {
  return request(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });
}
```

A másik kettő, a `getRecords` és a `deleteRecord`, egy-egy sor: [`samples/ch11/api.js`, 17–32. sor](samples/ch11/api.js#L17-L32).

**Működés:**

1. A `request` elküldi a kérést. Ha a válasz nem jó, kiolvassa a szerver üzenetét, és kivételt dob vele.
2. A `204`-es válasznak nincs törzse: ott a `json()` hibát adna.
3. A `POST` három dolgot ad meg: a metódust, azt, hogy JSON-t küldünk (`headers`), és magát az adatot **szövegként** (`body`).

> **Tipikus hiba: lemaradt a `Content-Type`**
>
> A szerver nem tudja, hogy JSON-t kap. Az ASP.NET Core ilyenkor `415 Unsupported Media Type` választ ad.

## 11.4. A rekordtábla

Az `index.html` a `main.js`-t tölti be, `type="module"`-lal. A `<main>` ([`samples/ch11/index.html`, 16–52. sor](samples/ch11/index.html#L16-L52)) részei: egy rejtett hibadoboz (`error`), a „Betöltés…” felirat (`loading`), a táblázat üres törzzsel (`records`), az űrlap (`record-form`), és a sorok mintája egy `<template>` elemben:

```html
<template id="row-template">
  <tr>
    <td class="name"></td>
    <td class="machine"></td>
    <td class="score text-end"></td>
    <td class="text-end"><button type="button" class="btn btn-sm btn-outline-danger">Törlés</button></td>
  </tr>
</template>
```

> **Új elem: `<template>`**
>
> A tartalma nem látszik az oldalon. A program lemásolja (`template.content.cloneNode(true)`), és kitölti. Olvashatóbb, mint sok `createElement` egymás után.

A `main.js` elején az import és az oldal öt eleme áll: [`samples/ch11/main.js`, 3–9. sor](samples/ch11/main.js#L3-L9). A lényeg három rövid függvény. Egy sor a sablonból:

```js
function createRow(record) {
  const row = template.content.cloneNode(true).querySelector("tr");
  row.querySelector(".name").textContent = record.name;
  row.querySelector(".machine").textContent = record.machine;
  row.querySelector(".score").textContent = record.score.toLocaleString("hu-HU");
  row.querySelector("button").addEventListener("click", () => run(() => deleteRecord(record.id)));
  return row;
}
```

A lista frissítése, és a `run`, amelyen minden művelet átmegy:

```js
async function refresh() {
  const records = await getRecords();
  recordsBody.replaceChildren(...records.map(createRow));
}

async function run(action) {
  errorBox.hidden = true;
  loading.hidden = false;
  try {
    await action();
    await refresh();
    return true;
  } catch (error) {
    errorBox.textContent = error instanceof TypeError ? "A szerver nem érhető el. Elindítottad?" : error.message;
    errorBox.hidden = false;
    return false;
  } finally {
    loading.hidden = true;
  }
}
```

Az űrlap elküldése és az első betöltés:

```js
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const saved = await run(() => addRecord({ ...data, score: Number(data.score) }));
  if (saved) {
    form.reset();
  }
});

run(async () => {});
```

**Működés:**

1. Minden művelet a `run`-on megy át: ez kapcsolja a „Betöltés…” feliratot, és ez mutatja a hibát.
2. A művelet után mindig **újra lekéri** a listát. Így azt látod, ami a szerveren van, akkor is, ha közben más is módosította.
3. Ha a `fetch` el sem éri a szervert, `TypeError` keletkezik: ennek külön üzenete van.
4. Az űrlap csak **sikeres** mentés után ürül ki. Hiba esetén a látogató nem veszíti el, amit beírt.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Futó szerver mellett megnyitod az oldalt. | Négy rekord. |
| Felveszel egyet, és egy másik böngészőben is megnyitod. | Ott is látszik. |
| A pontszám `-10`. | Piros doboz a szerver üzenetével, a mezők megmaradnak. |
| Leállítod a szervert, és törölni próbálsz. | „A szerver nem érhető el. Elindítottad?” |
| `node server.mjs --slow` | Másfél másodpercig látszik a „Betöltés…”. |
| Névnek beírod: `<b>Kati</b>`. | Szövegként jelenik meg, nem félkövéren (5.1. rész). |

> **Új elem: eredet (origin) és CORS**
>
> ![A 127.0.0.1:5500-ról betöltött oldal a localhost:3000 szervert hívja: más eredet, engedély kell](img/cors.svg)
>
> Az **eredet** a protokoll, a gépnév és a port együtt. Az oldalad a `http://127.0.0.1:5500`-ról jön, az API a `http://localhost:3000`-en van: két különböző eredet.
>
> A böngésző alapból nem adja oda egy másik eredet válaszát, különben egy rosszindulatú oldal a te belépéseddel olvashatná a leveleidet. A **CORS** (Cross-Origin Resource Sharing) az engedély: a **szerver** egy fejlécben megmondja, kinek a kéréseit fogadja el. A gyakorló szerver mindenkiét.
>
> Ha a konzolban *blocked by CORS policy* áll, a megoldás a szerveren van, nem a JavaScriptben.

> **Új elem: API-kulcs**
>
> Az idegen szolgáltatások (térkép, időjárás) gyakran **API-kulcsot** kérnek: ebből tudják, ki használja őket, és mennyit. Regisztrációkor kapod, és fejlécben vagy a cím végén küldöd el:
>
> ```js
> const response = await fetch("https://api.example/weather?city=Budapest", {
>   headers: { "X-Api-Key": "ide-jön-a-kulcs" },
> });
> ```
>
> Ami a JavaScript-fájlban van, azt **bárki elolvashatja**. Fizetős vagy titkos kulcs ezért nem kerülhet a böngészőbe, és a GitHubra sem: azt a saját szervered tárolja, és ő hívja a szolgáltatást.

**Továbbfejlesztési lehetőségek:**

- Szűrés gépenként a szerveren: a `getRecords` kapjon paramétert, és tedd a címbe (`URLSearchParams`).
- Módosítás: a sorra kattintva az adatok az űrlapba kerülnek, a mentés ilyenkor `PUT`.
- Mentés közben a gomb legyen letiltva (`button.disabled = true`), hogy ne lehessen kétszer elküldeni.

## Melyik státuszkód?

Melyik kódot küldi a gyakorló szerver, és miért?

1. `GET /api/records/99`
2. `POST /api/records`, a törzsben: `{ "name": "", "machine": "Labi 8", "score": 100 }`
3. `DELETE /api/records/2`, majd ugyanez még egyszer
4. `GET /api/record`

Tipp: a böngésző címsorával csak `GET` kérést tudsz küldeni. A többihez a konzolba írd: `(await fetch("http://localhost:3000/api/records/2", { method: "DELETE" })).status`.

## Gyakorló feladatok

Mindhárom feladathoz fusson a gyakorló szerver.

### 11/1. Rekordkereső ★☆☆

**Kapott fájl:** [`files/11-1-record-search`](files/11-1-record-search): [`index.html`](files/11-1-record-search/index.html)

![Kereső „Labi 8” szöveggel, alatta: 2 találat, két név pontszámmal](img/t11-1.png)

1. Induláskor mind a négy rekord látszik, kereséskor a **szerver** szűr, a `?machine=` paraméterrel.
2. A gép nevében szóköz van. A címet ne kézzel fűzd össze!
3. Külön üzenet legyen, ha nincs találat, és ha a szerver nem érhető el.
4. A szűrés csak pontos egyezésre működik. Hol kellene átírni, hogy a „labi” is elég legyen?

### 11/2. Kijelző a bejárat fölött ★★☆

**Kapott fájl:** [`files/11-2-podium-display`](files/11-2-podium-display): [`index.html`](files/11-2-podium-display/index.html)

![Sötét háttéren a dobogó három neve nagy betűkkel, alatta: Frissítve](img/t11-2.png)

1. Az oldal magától, öt másodpercenként frissül, újratöltés nélkül.
2. Csak a három legjobb látszik, sorrendben.
3. Állítsd le a szervert: a régi adatok maradjanak kint, alattuk ez álljon: „Nincs kapcsolat, a régi adatok látszanak.” Indítsd újra: magától helyreáll.
4. Vegyél fel közben új rekordot a fejezet rekordtáblájában, és figyeld a kijelzőt.

### 11/3. Pontszám javítása ★★★

**Kapott fájl:** [`files/11-3-record-editor`](files/11-3-record-editor): [`index.html`](files/11-3-record-editor/index.html)

![Betöltött rekord szerkesztése, a −5 pontra a szerver üzenete: A pontszám pozitív egész szám legyen](img/t11-3.png)

1. Az azonosító megadása után a rekord egyetlen `GET` kéréssel töltődik be. A 99-es azonosítóra a szerver üzenete jelenik meg.
2. A mentés `PUT` kérés. A pontszám **számként** menjen el, ne szövegként. Mit válaszol a szerver, ha elfelejted?
3. A szerverrel egy külön `api.js` modul beszél.
4. Hibás pontszámnál a beírt adatok megmaradnak.

## Összefoglalás

- `GET`, `POST`, `PUT`, `DELETE`; 2xx jó, 4xx a kérés hibás, 5xx a szerver.
- JSON küldésekor: `method`, `Content-Type`, `JSON.stringify`.
- Minden művelet után friss adat a szerverről.
- Más eredetnél a szerver ad engedélyt: CORS.
