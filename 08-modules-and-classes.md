# 8. Modulok és osztályok

| | |
|---|---|
| **Témakör** | `import`, `export`, `class`, privát mező, prototípus |
| **Előfeltétel** | 6. fejezet |
| **Törzsfeladatok** | 8.1–8.2. |
| **Becsült idő** | 90 perc |
| **Mintakód** | [`samples/ch08`](samples/ch08) |

A rekordtábla még elfért egyetlen fájlban. Egy valódi alkalmazás nem fér el. Ebben a fejezetben megtanulod részekre bontani a programot. A példa egy **dobogó**: a felvett rekordok közül a három legjobbat mutatja.

## 8.1. Modulok

**Cél:** három fájl, mindegyiknek egy dolga van.

```text
podium
├─ index.html
├─ main.js       az oldal és az események
├─ records.js    a rekordok szabályai, az oldalról nem tud
└─ storage.js    betöltés a localStorage-ból
```

Az oldal csak a `main.js`-t tölti be, a `<head>`-ben:

```html
<script src="main.js" type="module"></script>
```

A `<main>` tartalma egy űrlap három mezővel (`name`, `machine`, `score`), egy `message` azonosítójú bekezdés és egy üres `<ol id="top">`: [`samples/ch08/index.html`, 17–27. sor](samples/ch08/index.html#L17-L27). Másold be a sajátodba.

A `main.js` első két sora hozza be a másik kettőt:

```js
import { RecordList } from "./records.js";
import { load } from "./storage.js";
```

> **Új elem: `export`, `import`**
>
> - `export function load() { … }`: ezt más fájl is használhatja. Ami előtt nincs `export`, az a modul magánügye.
> - `import { load } from "./storage.js"`: a név a kapcsos zárójelben, az út `./` kezdettel és `.js` végződéssel.
> - `export default …`: fájlonként egy lehet; `import bármi from "./fájl.js"`, zárójel nélkül. Régebbi kódban gyakori.
> - A `type="module"` automatikusan `defer` is.
>
> **Modul csak webszerverről működik.** Ha dupla kattintással, `file:///` címről nyitod meg az oldalt, a konzolban ez áll: *blocked by CORS policy*. Használd a Live Servert.

> **Jó tudni: csomagok**
>
> Az Angularnál és a többi keretrendszernél mások moduljait is importálod: `import { Component } from "@angular/core"`. Ezeket az **npm** nevű csomagkezelő tölti le a `node_modules` mappába, a listájuk a `package.json` fájlban van. Ezzel ott, a keretrendszer jegyzetében fogsz dolgozni.

## 8.2. Osztály

**Cél:** a rekordlista szabályai egy helyen legyenek.

```js
export class RecordList {
  #records = [];

  constructor(records = []) {
    this.#records = records;
  }

  get count() {
    return this.#records.length;
  }

  add(name, machine, score) {
    if (name.trim() === "") {
      throw new Error("A név nem lehet üres.");
    }
    if (!Number.isInteger(score) || score <= 0) {
      throw new Error("A pontszám pozitív egész szám legyen.");
    }

    const id = Math.max(0, ...this.#records.map((record) => record.id)) + 1;
    this.#records.push({ id, name: name.trim(), machine, score });
  }

  top(limit = 3) {
    return this.#records.toSorted((a, b) => b.score - a.score).slice(0, limit);
  }
}
```

> **Új elem: `class`**
>
> - Az **osztály** (class) tervrajz, a `new RecordList()` egy **példányt** készít belőle.
> - A `constructor` a létrehozáskor fut le.
> - A `this` az a példány, amelyiken a metódust hívták.
> - `#records`: **privát** mező, kívülről nem elérhető. Így csak a metódusokon át lehet módosítani, és azok betartatják a szabályokat.
> - `get count()`: lekérdezéskor fut le, zárójel nélkül hívod: `list.count`.
> - `class Junior extends Player`: öröklés; az ős konstruktorát a `super(…)` hívja.

> **Tipikus hiba: elveszett `this`**
>
> Ha egy metódust puszta függvényként adsz át (`addEventListener("click", list.add)`), a `this` már nem a listát jelenti. Csomagold nyílfüggvénybe: `() => list.add(…)`.

A tárolóból betöltő modul egyelőre egyetlen függvény:

```js
const key = "podium";

export function load() {
  return JSON.parse(localStorage.getItem(key)) ?? [];
}
```

A `main.js` köti össze a kettőt. A dobogó kirajzolása:

```js
const list = new RecordList(load());
const message = document.querySelector("#message");
const topList = document.querySelector("#top");

function render() {
  const items = list.top().map((record) => {
    const item = document.createElement("li");
    item.textContent = `${record.name}: ${record.score} (${record.machine})`;
    return item;
  });
  topList.replaceChildren(...items);
}
```

Végül az űrlap ([`samples/ch08/main.js`, 21–31. sor](samples/ch08/main.js#L21-L31)): a `FormData` három értékét átadja a `list.add`-nek, kiírja a darabszámot, kiüríti az űrlapot, és meghívja a `render`-t. Írd meg magad, a 7.5. rész alapján, és csak utána nézd meg a mintát.

A fájl utolsó sora még egy `render();`, hogy a dobogó az oldal megnyitásakor is kirajzolódjon. Frissítéskor viszont kiürül, mert menteni még nem tud a program: a `storage.js` egyelőre csak olvas.

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Felveszel négy rekordot. | A dobogón mindig a három legjobb látszik. |
| Üres névvel próbálod. | Az oldalon nem történik semmi, a konzolban piros hiba: „A név nem lehet üres.” A következő fejezetben ebből üzenet lesz. |
| Dupla kattintással, `file:///` címről nyitod meg. | A cím és az űrlap látszik, de a gomb nem vesz fel rekordot. A konzolban CORS-hiba. |

> **Jó tudni: ami az osztály mögött van**
>
> A `class` 2015-ös; előtte is voltak objektumok, közös tulajdonságokkal. Minden objektumnak van egy **prototípusa** (prototype): ha egy tulajdonságot nem talál magában, ott keresi tovább. Az osztály metódusai is a prototípusba kerülnek, ezért elég belőlük egy példány.
>
> ```js
> const machine = {
>   hello() {
>     return `Én vagyok a ${this.name}.`;
>   },
> };
>
> const labi = Object.create(machine);
> labi.name = "Labi 8";
> console.log(labi.hello(), Object.getPrototypeOf(labi) === machine);
> console.log(typeof [].map, Array.prototype.map === [].map);
> ```
>
> ```text
> Én vagyok a Labi 8. true
> function true
> ```
>
> Az `Object.create` olyan objektumot ad, amelynek a megadott a prototípusa. Saját kódban `class`-t írj, de ha régi leírásban `Array.prototype.map` áll, innen tudod, mi az.

## Mit ír ki?

1. ```js
   class Counter {
     #value = 0;
     add() {
       this.#value++;
       return this;
     }
     get value() {
       return this.#value;
     }
   }

   const a = new Counter();
   const b = new Counter();
   a.add().add();
   b.add();
   console.log(a.value, b.value);
   ```

## Gyakorló feladatok

### 8/1. Pénztárca ★☆☆

```js
const wallet = new Wallet();
console.log(wallet.deposit(5000));
console.log(wallet.spend(1200));
console.log(wallet.spend(9000));
console.log(wallet.deposit(-300));
wallet.history.push("+1000000");
console.log(wallet.balance, wallet.history);
```

```text
true
true
false
false
3800 [ '+5000', '-1200' ]
```

1. Az egyenleg és az előzmények privát mezők.
2. A két metódus azt adja vissza, sikerült-e. Sikertelen műveletnél semmi nem változik.
3. Az utolsó előtti sorban valaki csalni próbál. Mit kell visszaadnia a `history`-nak, hogy ne sikerüljön?

### 8/2. Kvíz három modulban ★★★

**Kapott fájlok:** [`files/08-2-quiz-modules`](files/08-2-quiz-modules): [`index.html`](files/08-2-quiz-modules/index.html), [`questions.js`](files/08-2-quiz-modules/questions.js)

![Kvízkérdés három válaszgombbal, fölötte: 1. kérdés a 3-ból](img/t08-2.png)

1. A `quiz.js` egy `Quiz` osztályt exportál: tudja, hol tart a játék, mi az aktuális kérdés, hány pont van, és véget ért-e. **Az oldalról semmit nem tud**, nincs benne `document`.
2. A `main.js` rajzol, és a kattintást átadja a `Quiz`-nek.
3. A végén a pontszám jelenik meg, a gombok eltűnnek.
4. Írj a `questions.js`-be két saját kérdést. Más fájlhoz ne kelljen hozzányúlnod.

## Összefoglalás

- `export` és `import`: minden fájlnak egy dolga van. Webszerver kell hozzá.
- `class`: adat és szabály együtt; a `#` mező kívülről nem látszik.
- `new` készít példányt, a `this` az a példány, amelyen a metódust hívták.
