# 6. Események, mentés, időzítő

| | |
|---|---|
| **Témakör** | események, eseménydelegálás, `localStorage`, `setTimeout` |
| **Előfeltétel** | 5. fejezet |
| **Törzsfeladatok** | 6.1–6.3. |
| **Becsült idő** | 2 × 90 perc |
| **Mintakód** | [`samples/ch06`](samples/ch06) |

A rekordtábla most kel életre: a gombokkal törölni lehet, és a változás a frissítést is túléli.

## 6.1. Események

Két eseményt már használtál: az `input` a keresőnél, a `change` a legördülő listánál indította el a rajzolást.

> **Új elem: események**
>
> | Esemény | Mikor? |
> |---|---|
> | `click` | kattintás, érintés, gombon az Enter is |
> | `input` | a mező tartalma változik, leütésenként |
> | `change` | a mező értéke megváltozott, és elhagyták; legördülőnél azonnal |
> | `submit` | űrlap elküldése (7. fejezet) |
> | `keydown` | billentyű; `event.key` mondja meg, melyik |
> | `mouseenter`, `mouseleave` | az egér be- és kilép |
> | `load` (az ablakon) | minden betöltődött, a képek is |
>
> A függvényed megkapja az **eseményobjektumot**: `event.target` az az elem, amelyen történt, az `event.preventDefault()` pedig letiltja a böngésző saját műveletét (például hogy a link elnavigáljon).

## 6.2. Törlés és eseménydelegálás

**Cél:** egyetlen eseménykezelő az összes, később keletkező gombhoz is.

```js
recordsBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) {
    return;
  }

  if (confirm("Biztosan törlöd a rekordot?")) {
    records = records.filter((record) => record.id !== Number(button.dataset.id));
    saveRecords();
    render();
  }
});
```

> **Új elem: eseménydelegálás (event delegation)**
>
> A kattintás a gombon keletkezik, de **felfelé halad a fában** (bubbling): a cella, a sor, a táblázattörzs is megkapja. Ezért elég a törzsre egyetlen kezelő. Akkor is működik, ha a sorokat közben újrarajzolod, hiszen a törzs a helyén marad.
>
> A `closest("button[data-id]")` a kattintott elemtől fölfelé keresi meg a gombot. Ha nincs, `null`: máshova kattintottak, nincs dolgunk.

A `confirm` egy igen–nem ablak, `true` vagy `false` az eredménye. A `Number(…)` azért kell, mert a `dataset` mindig szöveget ad, az azonosító viszont szám, és a `!==` nem alakít át. A `saveRecords` a következő lépésben készül el.

### Megmarad a frissítés után is

```js
function loadRecords() {
  const saved = localStorage.getItem("records");
  return saved ? JSON.parse(saved) : defaultRecords;
}

function saveRecords() {
  localStorage.setItem("records", JSON.stringify(records));
}
```

A lista mostantól a mentésből indul. A `let records = defaultRecords;` sort cseréld erre:

```js
let records = loadRecords();
```

> **Új elem: `localStorage`**
>
> A böngésző kis tárolója, webhelyenként külön. Csak **szöveget** tud, ezért kell a JSON.
>
> - `setItem(kulcs, szöveg)`, `getItem(kulcs)` (ha nincs, `null`), `removeItem(kulcs)`, `clear()`.
> - A `sessionStorage` ugyanez, de a lap bezárásakor kiürül.
> - A DevToolsban az *Application* fülön látod a tartalmát.
>
> A látogató gépén van: ő átírhatja, más gépen nem látszik, és jelszót ne tegyél bele.

> **Jó tudni: és a süti?**
>
> A **süti** (cookie) is a látogató gépén tárolt apró szöveg, de azt a böngésző **minden kéréssel elküldi a szervernek**. Erről ismer meg egy oldal, miután beléptél. Többnyire a szerver állítja be, JavaScriptből ritkán van vele dolgod.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Törlöd Bencét, és frissítesz. | Nincs a listán. |
| Az *Application → Local Storage* alatt törlöd a `records` kulcsot, és frissítesz. | Megint négy sor van. |

A teljes program: [`samples/ch06/script.js`](samples/ch06/script.js).

**Továbbfejlesztési lehetőségek:**

- Az oszlopfejlécre kattintva rendezzen a szerint az oszlop szerint, másodszorra fordítva.
- Legyen „Visszavonás” gomb: az utoljára törölt rekord visszakerül.
- Ha nincs találat, a táblázat helyén ez álljon: „Nincs ilyen rekord.”

## 6.3. Időzítő

> **Új elem: időzítő**
>
> ```js
> const timer = setTimeout(() => {
>   message.hidden = true;
> }, 3000);
> clearTimeout(timer);
> ```
>
> A `setTimeout` egyszer futtatja le a függvényt, ennyi ezredmásodperc múlva, a `setInterval` ismételten. A `clearTimeout`, `clearInterval` leállítja. Tipikus használata: a keresés csak akkor induljon, ha a látogató 300 ezredmásodperce nem ütött le billentyűt. Minden leütésnél leállítod az előző időzítőt, és újat indítasz. A fenti példa csak az írásmódot mutatja: a rögtön leállított időzítő soha nem jár le.

## Kapott program

Minden kattintásra egyre több üzenet jelenik meg: először egy, aztán kettő, aztán négy. Miért?

```js
const button = document.querySelector("#add");

function setup() {
  button.addEventListener("click", () => {
    console.log("kattintás");
    setup();
  });
}

setup();
```

## Gyakorló feladatok

### 6/1. Teendők ★★☆

**Kapott fájl:** [`files/06-1-todo-list`](files/06-1-todo-list): [`index.html`](files/06-1-todo-list/index.html)

![Teendőlista: három tétel, a második áthúzva, alatta: Hátravan: 2](img/t06-1.png)

1. A gombbal és az **Enter**rel is felvehető új tétel, üres szöveg nem.
2. A szövegre kattintva áthúzza, újra rákattintva visszaállítja.
3. Minden tétel végén „Törlés” gomb van. A lista frissítés után is megmarad.
4. A kattintásokat egyetlen eseménykezelő figyeli, a listán.
5. Ha minden kész, ez álljon alul: „Minden kész. Gyanús.”

### 6/2. Képnézegető ★☆☆

**Kapott fájlok:** [`files/06-2-picture-viewer`](files/06-2-picture-viewer): [`index.html`](files/06-2-picture-viewer/index.html), [`images`](files/06-2-picture-viewer/images) mappa

![Egy tó képe, alatta az Előző és a Következő gomb, középen: 4 / 5](img/t06-2.png)

1. A képek neve és címe egy tömbben van. Az `alt` is változik, nem csak a kép.
2. Az utolsó után az első jön, az első előtt az utolsó. A maradékos osztással elég egyetlen sor.
3. A bal és a jobb nyíl billentyűvel is léptethető (`ArrowLeft`, `ArrowRight`). A billentyűt az egész oldalon figyeld: `document.addEventListener("keydown", …)`.

### 6/3. Mi volt ebédre? ★★★

Memóriajáték négy pár étellel.

**Kapott fájlok:** [`files/06-3-memory-game`](files/06-3-memory-game): [`index.html`](files/06-3-memory-game/index.html), [`style.css`](files/06-3-memory-game/style.css), [`images`](files/06-3-memory-game/images) mappa

![Nyolc lap, közülük három felfordítva, fölöttük: 1 próbálkozás](img/t06-3.png)

1. A lapok gombok, bennük egy kép. A kapott CSS a képet csak akkor mutatja, ha a gombon `open` osztály van.
2. Két egyforma lap felfordítva marad, két különböző 0,8 másodperc múlva visszafordul.
3. Amíg két lap vár a visszafordításra, a kattintás nem csinál semmit. A már felfordított lapra kattintás sem.
4. A lapok minden induláskor más sorrendben vannak. A keverés: hátulról előre haladva minden elemet cserélj meg egy véletlenszerűen választott, előtte lévővel (vagy önmagával).
5. A végén írja ki, hány próbálkozásból sikerült.

## Összefoglalás

- Az esemény felfelé halad a fában: egy kezelő a szülőn elég, a `closest` megkeresi a kattintott elemet.
- Adat módosítása, mentés, újrarajzolás: mindig ebben a sorrendben.
- `localStorage`: szöveg, JSON-nal bármi.
- `setTimeout`: egyszer, később; `setInterval`: ismételve.
