# 7. Űrlapok

| | |
|---|---|
| **Témakör** | űrlapelemek, címkék, ellenőrzés a böngészőben, Bootstrap-űrlap, `FormData` |
| **Előfeltétel** | 6. fejezet; a 7.1–7.3. rész JavaScript nélkül is feldolgozható |
| **Törzsfeladatok** | 7.1–7.5. |
| **Becsült idő** | 2 × 90 perc |
| **Mintakód** | [`samples/ch07`](samples/ch07) |

Eddig az oldal beszélt a látogatóhoz. Az űrlappal a látogató válaszol. Elkészül a szombati bajnokság nevezési lapja.

![A nevezési lap: a hibás mezők pirosak, alattuk a magyarázat](img/ch07.png)

## 7.1. Egy mező

Bootstrap-oldal (az alapjegyzet 15.2. része), a `<main>`-ben egy `<h1>`, alatta az űrlap. A nyitó címke:

```html
<form id="entry-form" novalidate>
```

Az első mező:

```html
<div class="mb-3">
  <label for="name" class="form-label">Név</label>
  <input type="text" id="name" name="name" class="form-control" required minlength="2" maxlength="40"
    autocomplete="name">
  <div class="invalid-feedback">A név 2–40 karakter legyen.</div>
</div>
```

A többi mező ez után következik, a képen látható sorrendben, a végén a két gombbal és a `</form>` címkével. A `novalidate` szerepe a 7.5. részben derül ki.

> **Új elem: `form`, `label`, `input`**
>
> - A `<form>` fogja össze a mezőket.
> - A `name` az adat neve: **név nélkül a mező értéke elvész** küldéskor.
> - Az `id` a címkének kell: `<label for="name">`. Ettől a feliratra kattintva is a mezőbe kerül a kurzor, és a képernyőolvasó tudja, mit kell beírni.
> - A `placeholder` halvány minta, amely gépeléskor eltűnik. A címkét nem helyettesíti.

## 7.2. Mezőfajták

> **Új elem: az `input` típusai**
>
> | Típus | Mire? | Telefonon |
> |---|---|---|
> | `text`, `search` | rövid szöveg | |
> | `email`, `url`, `tel` | cím, webcím, telefonszám | hozzá illő billentyűzet |
> | `password` | jelszó, pontokkal | |
> | `number` | szám; `min`, `max`, `step` | számbillentyűzet |
> | `range` | csúszka | |
> | `date`, `time` | dátum, idő | naptár |
> | `checkbox` | be- vagy kikapcsolva | |
> | `radio` | több közül egy; az azonos `name` köti össze őket | |
> | `file` | fájl; `accept="image/*"` | fényképező is |
> | `color` | színválasztó | |
> | `hidden` | nem látszik, de elküldi | |
>
> Nem `input`: `<textarea>` (több soros szöveg), `<select>` és benne `<option>` (legördülő lista). A `<fieldset>` és a `<legend>` összetartozó mezőket foglal keretbe, címmel.

A nevezési lap legördülő listája, választógombjai, szövegdoboza és a két gomb:

```html
<div class="mb-3">
  <label for="machine" class="form-label">Kedvenc gép</label>
  <select id="machine" name="machine" class="form-select" required>
    <option value="">Válassz!</option>
    <option>Űrkapitány</option>
    <option>Banánugró</option>
    <option>Neon Rali</option>
    <option>Labi 8</option>
    <option>Holdfény</option>
  </select>
  <div class="invalid-feedback">Válassz egy gépet.</div>
</div>
```

```html
<fieldset class="mb-3">
  <legend class="fs-6">Kategória</legend>
  <div class="form-check">
    <input type="radio" id="junior" name="category" value="junior" class="form-check-input" checked>
    <label for="junior" class="form-check-label">Ifjúsági</label>
  </div>
  <div class="form-check">
    <input type="radio" id="adult" name="category" value="adult" class="form-check-input">
    <label for="adult" class="form-check-label">Felnőtt</label>
  </div>
</fieldset>
```

```html
<div class="mb-3">
  <label for="message" class="form-label">Üzenet</label>
  <textarea id="message" name="message" rows="3" class="form-control"></textarea>
</div>
```

```html
<button type="submit" class="btn btn-primary">Nevezek</button>
<button type="reset" class="btn btn-link">Törlés</button>
```

> **Tipikus hiba: a gomb újratölti az oldalt**
>
> Űrlapon belül a `type` nélküli `<button>` **elküldi** az űrlapot. Ha a gombnak más a dolga, írd ki: `type="button"`.

> **Új elem: Bootstrap-űrlap**
>
> | Osztály | Mire? |
> |---|---|
> | `form-label` | címke |
> | `form-control` | szövegmező, `textarea`, fájl |
> | `form-select` | legördülő lista |
> | `form-check`, `form-check-input`, `form-check-label` | jelölőnégyzet, választógomb |
> | `form-text` | segítő szöveg a mező alatt |
> | `input-group`, `input-group-text` | mező elé vagy mögé ragasztott felirat, például „Ft” |
> | `is-invalid`, `is-valid` | piros, zöld jelzés egy mezőn |
> | `invalid-feedback` | hibaszöveg; csak akkor látszik, ha az **előtte lévő** testvér mező hibás |

## 7.3. Ellenőrzés a böngészőben

> **Új elem: ellenőrző attribútumok**
>
> | Attribútum | Mit követel? |
> |---|---|
> | `required` | ne legyen üres; jelölőnégyzetnél legyen bejelölve |
> | `minlength`, `maxlength` | a szöveg hossza |
> | `min`, `max`, `step` | szám, dátum tartománya |
> | `type="email"`, `type="url"` | a formája |
> | `pattern="…"` | illeszkedjen a mintára |
>
> A CSS-ben az `:invalid` és a `:valid` álosztály jelzi az állapotot.

A név után az e-mail, majd egy sorban az életkor és a tagsági kód:

```html
<div class="mb-3">
  <label for="email" class="form-label">E-mail</label>
  <input type="email" id="email" name="email" class="form-control" required autocomplete="email"
    placeholder="anna@email.example">
  <div class="invalid-feedback">Írj be egy érvényes e-mail-címet.</div>
</div>
```

```html
<div class="row">
  <div class="col-md-6 mb-3">
    <label for="age" class="form-label">Életkor</label>
    <input type="number" id="age" name="age" class="form-control" required min="8" max="99">
    <div class="invalid-feedback">8 és 99 év között lehet nevezni.</div>
  </div>
  <div class="col-md-6 mb-3">
    <label for="code" class="form-label">Tagsági kód (ha van)</label>
    <input type="text" id="code" name="code" class="form-control" pattern="PP-[0-9]{4}"
      aria-describedby="code-help">
    <div id="code-help" class="form-text">Például: PP-0042</div>
    <div class="invalid-feedback">A kód PP-, majd négy számjegy.</div>
  </div>
</div>
```

A gombok elé a szabályzat:

```html
<div class="form-check mb-3">
  <input type="checkbox" id="rules" name="rules" class="form-check-input" required>
  <label for="rules" class="form-check-label">Elfogadom a versenyszabályzatot</label>
  <div class="invalid-feedback">A nevezéshez ez szükséges.</div>
</div>
```

A tagsági kód `PP-` után négy számjegy. Ezt egy **reguláris kifejezés** (regular expression, regex) írja le: `PP-[0-9]{4}`.

| Jel | Jelentése | Példa |
|---|---|---|
| `[0-9]`, `[a-z]`, `[abc]` | egy karakter a felsoroltak közül | `[A-Z][0-9]`: B7 |
| `\d` | számjegy | |
| `.` | bármilyen karakter | |
| `{4}`, `{2,5}` | ennyiszer | `[0-9]{4}`: 1184 |
| `+`, `*`, `?` | legalább egyszer; akárhányszor; legfeljebb egyszer | `ab?c`: ac, abc |
| `( \| )` | vagy | `(jpg\|png)` |
| `^`, `$` | a szöveg eleje, vége; a `pattern`-ben nem kell kiírni | |

JavaScriptben két perjel közé kerül:

```js
const codePattern = /^PP-\d{4}$/;
console.log(codePattern.test("PP-0042"), codePattern.test("PP-42"));
console.log("2027. 01. 09.".match(/\d+/g));
console.log("kék  pont".replace(/\s+/g, "-"));
```

```text
true false
[ '2027', '01', '09' ]
kék-pont
```

> **Fontos: a böngészős ellenőrzés udvariasság, nem védelem.** Aki akarja, a DevToolsban kitörli a `required` szót, vagy a böngésző nélkül küld kérést. Ezért a **szerver mindig újra ellenőriz**. A böngészőbeli azért kell, hogy a tisztességes látogató azonnal megtudja, mit rontott el.

## 7.4. Mi történik küldéskor?

JavaScript nélkül a böngésző összegyűjti a mezőket, és egy új oldalt kér a szervertől:

```html
<form action="/entries" method="post">
  <label for="team">Csapat</label>
  <input id="team" name="team">
  <button type="submit">Küldés</button>
</form>
```

- `action`: melyik címre. `method="get"`: az adatok a cím végére kerülnek (`?team=Pixel`), kereséshez jó. `method="post"`: a kérés belsejébe, adatok mentéséhez ez kell.

Az ASP.NET Core MVC így dolgozik. A másik lehetőség, hogy a küldést JavaScripttel elkapod, és az oldal helyben marad.

## 7.5. Az űrlap és a JavaScript

**Cél:** hibás mezőnél nem engedjük tovább, jó adatoknál köszönet jelenik meg.

A `<form>` elemen `novalidate` áll: a böngésző saját buborékjai helyett a Bootstrap piros feliratait mutatjuk.

A köszönet helye a `</form>` után:

```html
<div id="result" class="alert alert-success mt-3" role="status" hidden></div>
```

A `script.js`, a `<head>`-ben `defer`-rel bekötve. Az elejére a két elem, `form` és `result`, aztán az esemény:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.hidden = true;

  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    form.querySelector(":invalid").focus();
    return;
  }
```

Idáig csak akkor jut el, ha minden mező jó. Az adatok kiolvasása ([`samples/ch07/script.js`, 20–31. sor](samples/ch07/script.js#L20-L31)) és a köszönet a függvény második fele:

```js
  const data = new FormData(form);
  const entry = {
    name: data.get("name").trim(),
    email: data.get("email"),
    age: Number(data.get("age")),
    machine: data.get("machine"),
    category: data.get("category"),
    rules: data.has("rules"),
  };
  console.log(entry);

  result.textContent = `Köszönjük, ${entry.name}! Szombaton 18 órakor várunk.`;
  result.hidden = false;
  form.reset();
  form.classList.remove("was-validated");
});
```

> **Új elem: `submit`, `checkValidity`, `FormData`**
>
> - A `submit` eseményt a **formra** kötöd, nem a gombra: az Enterrel is elküldhető.
> - `event.preventDefault()`: az oldal nem töltődik újra. Ez legyen az első sor.
> - `form.checkValidity()`: igaz, ha minden mező megfelel.
> - A `was-validated` osztály hatására a Bootstrap kiszínezi a mezőket.
> - `new FormData(form)`: az összes `name`-mel rendelkező mező. `get("age")` az értéke, mindig **szövegként**; a be nem jelölt négyzet egyáltalán nincs benne, ezért `has`.
> - `Object.fromEntries(new FormData(form))`: az egész egy objektumban, ha nem kell átalakítás.

Saját szabály is lehet, amelyet attribútummal nem tudsz leírni:

```js
const emailInput = document.querySelector("#email");

emailInput.addEventListener("input", () => {
  const ours = emailInput.value.endsWith("@pixelpince.example");
  emailInput.setCustomValidity(ours ? "Ez a mi címünk." : "");
});
```

Üres szöveggel jelzed, hogy nincs hiba. A mező innentől a `checkValidity()` szerint is hibás, amíg a szöveg nem üres. A `novalidate` miatt viszont a böngésző nem mutatja meg a szöveget: az `emailInput.validationMessage` adja vissza, és neked kell kiírnod.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Üresen elküldöd. | A kötelező mezők pirosak, a kurzor az elsőbe ugrik. |
| A kódhoz beírod: `PP-42`. | Piros. `PP-0042`-vel zöld. Üresen is jó, mert nem kötelező. |
| Mindent jól töltesz ki, Enter. | Zöld köszönet, az űrlap kiürül. |
| Megnézed a konzolt. | Az objektumban az `age` szám, a `rules` igaz. |

A teljes űrlap: [`samples/ch07/index.html`, 19–91. sor](samples/ch07/index.html#L19-L91).

> **Új elem: `URLSearchParams`**
>
> A cím végén lévő `?név=érték` részt kezeli, az ékezeteket és a különleges jeleket is átkódolja:

```js
const params = new URLSearchParams({ search: "Zsófi & Lili", page: 2 });
console.log(params.toString());

const url = new URL("https://pixelpince.example/records?machine=Labi+8&page=3");
console.log(url.searchParams.get("machine"), url.pathname);
console.log(encodeURIComponent("rock & roll"));
```

```text
search=Zs%C3%B3fi+%26+Lili&page=2
Labi 8 /records
rock%20%26%20roll
```

Űrlapból egy lépésben: `new URLSearchParams(new FormData(form))`. Az oldal saját címét a `location` tárolja. A `history.replaceState(null, "", "?page=2")` a címsort az oldal újratöltése nélkül írja át: így a szűrés eredménye könyvjelzőbe tehető.

## Kapott űrlap

Négy hiba miatt nem érkezik meg minden adat, vagy nehéz kitölteni. Melyek ezek?

```html
<form>
  <label for="nev">Név</label>
  <input type="text" id="name">
  <input type="radio" name="size-s" value="S"> S
  <input type="radio" name="size-m" value="M"> M
  <button>Mégse</button>
  <button type="submit">Rendelés</button>
</form>
```

## Gyakorló feladatok

### 7/1. Olvasói levél ★★☆

Az iskolaújság űrlapja teljes egészében a te munkád, a HTML is.

![Űrlap névvel, hibás e-mail-címmel és üzenettel, alatta: Még 148 karakter](img/t07-1.png)

1. A név legalább két betű, az e-mail érvényes cím, az üzenet kötelező és legfeljebb 200 karakter.
2. Gépelés közben alatta látszik, mennyi maradt. Húsz alatt piros.
3. Hibás mezőnél a magyar üzenet jelenik meg, és nem küldi el.
4. Siker után név szerint köszöni meg, és kiürül. A számláló is visszaáll 200-ra.

### 7/2. Bábszínház ★★☆

**Kapott fájl:** [`files/07-2-ticket-order`](files/07-2-ticket-order): [`index.html`](files/07-2-ticket-order/index.html)

![Jegyrendelés: Hamlet, zoknikkal, 12 jegy elöl, kukoricával, fizetendő 32 220 Ft](img/t07-2.png)

1. A fizetendő összeg minden változáskor frissül. Elég egyetlen eseménykezelő, az űrlapon.
2. Az első sorokba szóló jegy 300 Ft-tal drágább, tíz jegytől az egész 10%-kal olcsóbb. A kukorica ára nem csökken.
3. Hibás darabszámnál (üres, 0, 31) összeg helyett figyelmeztetés látszik.
4. Ellenőrizd a képen látható esetet fejben is, mielőtt elhiszed.

### 7/3. Jelszó kétszer ★★☆

A HTML-t is te írod: két jelszómező, egy jelölőnégyzet és egy gomb.

![Két jelszómező, a második piros: A két jelszó nem egyezik](img/t07-3.png)

1. A jelszó legalább 8 karakter, és mindkét mezőbe ugyanazt kell írni. Az eltérést a `setCustomValidity` jelezze.
2. Mi történik, ha a második mező kitöltése **után** az elsőt írják át? Azt is kezeld.
3. A „Mutasd” bejelölésére a pöttyök helyett a szöveg látszik.

Ez csak a látogatót segíti. A jelszót a szervernek is ellenőriznie kell, mert a böngészőben futó kód megkerülhető.

## Összefoglalás

- Minden mezőnek legyen `label`-je, `id`-ja és `name`-je.
- Az egyszerű szabályok attribútumok: `required`, `min`, `pattern`.
- `submit` a formon, `preventDefault()`, `checkValidity()`, `FormData`.
- A szerver akkor is ellenőriz, ha a böngésző már megtette.
