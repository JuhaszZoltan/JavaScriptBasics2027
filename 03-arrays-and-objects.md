# 3. Tömbök és objektumok

| | |
|---|---|
| **Témakör** | tömb, objektum, `map`, `filter`, `find`, `reduce`, rendezés |
| **Előfeltétel** | 2. fejezet |
| **Törzsfeladatok** | 3.1–3.3. |
| **Becsült idő** | 2 × 90 perc |

Egy weboldal szinte mindig **listát** mutat: termékeket, híreket, üzeneteket. Ha a listákkal jól bánsz, a keretrendszerek nagy része ismerős lesz.

## 3.1. Tömb

```js
const machines = ["Labi 8", "Neon Rali", "Holdfény"];

console.log(machines[0], machines.length, machines.at(-1));

machines.push("Űrkapitány");
machines[1] = "Banánugró";
console.log(machines);
console.log(machines.indexOf("Holdfény"), machines.includes("Pong"));
```

```text
Labi 8 3 Holdfény
[ 'Labi 8', 'Banánugró', 'Holdfény', 'Űrkapitány' ]
2 false
```

> **Új elem: tömb (array)**
>
> - A számozás **nullától** indul. Az utolsó: `at(-1)`.
> - `push`: a végére, `pop`: a végéről, `unshift`: az elejére, `shift`: az elejéről.
> - `splice(1, 2)`: az 1-es helytől két elemet kivesz. `slice(1, 3)`: másolatot ad egy szakaszról, az eredetit békén hagyja.
> - `join(", ")`: szöveggé fűzi össze.
>
> A `const` csak azt jelenti, hogy a név nem mutathat másik tömbre. Az elemei változhatnak.

## 3.2. Objektum

```js
const record = {
  name: "Zsófi",
  machine: "Labi 8",
  score: 31400,
};

record.score += 500;
record.date = "2027-01-09";

console.log(record.name, record.score);
console.log(record["machine"]);
console.log(Object.keys(record));
console.log("team" in record, record.team);
```

```text
Zsófi 31900
Labi 8
[ 'name', 'machine', 'score', 'date' ]
false undefined
```

> **Új elem: objektum (object)**
>
> Összetartozó értékek, név szerint. Egy `név: érték` pár neve **tulajdonság** (property). Ha az érték függvény, **metódusnak** (method) hívjuk.
>
> A szögletes zárójeles alak akkor kell, ha a név változóban van: `record[key]`. Ami nincs, az `undefined`, nem hiba.

Tömb, benne objektumok: ez a webes adatok leggyakoribb formája. A fejezet további részében ezzel dolgozunk:

```js
const records = [
  { name: "Zsófi", machine: "Labi 8", score: 31400 },
  { name: "Bence", machine: "Űrkapitány", score: 29850 },
  { name: "Áron", machine: "Neon Rali", score: 27200 },
  { name: "Lili", machine: "Labi 8", score: 24900 },
];

console.log(records[1].name);
console.table(records);
```

```text
Bence
┌─────────┬─────────┬──────────────┬───────┐
│ (index) │ name    │ machine      │ score │
├─────────┼─────────┼──────────────┼───────┤
│ 0       │ 'Zsófi' │ 'Labi 8'     │ 31400 │
│ 1       │ 'Bence' │ 'Űrkapitány' │ 29850 │
│ 2       │ 'Áron'  │ 'Neon Rali'  │ 27200 │
│ 3       │ 'Lili'  │ 'Labi 8'     │ 24900 │
└─────────┴─────────┴──────────────┴───────┘
```

A `console.table` táblázatként rajzolja ki: hibakereséskor aranyat ér.

## 3.3. Tömbműveletek

Ciklus helyett megmondod, **mit** szeretnél, és átadsz egy függvényt, amely egy elemről dönt.

```js
const names = records.map((record) => record.name);
console.log(names);

const labi = records.filter((record) => record.machine === "Labi 8");
console.log(labi.length);

const first = records.find((record) => record.score < 28000);
console.log(first.name);

const total = records.reduce((sum, record) => sum + record.score, 0);
console.log(total);
```

```text
[ 'Zsófi', 'Bence', 'Áron', 'Lili' ]
2
Áron
113350
```

> **Új elem: a legfontosabb tömbműveletek**
>
> | Művelet | Mit ad vissza? |
> |---|---|
> | `map(f)` | ugyanolyan hosszú új tömb, minden elem átalakítva |
> | `filter(f)` | új tömb azokkal, amelyekre igaz |
> | `find(f)` | az **első** elem, amelyre igaz, vagy `undefined` |
> | `findIndex(f)` | annak a sorszáma, vagy -1 |
> | `some(f)`, `every(f)` | van-e ilyen, mind ilyen-e |
> | `reduce(f, kezdő)` | egyetlen érték: összeg, legnagyobb, bármi |
> | `toSorted(f)` | rendezett **másolat** |
> | `forEach(f)` | semmi; csak végigmegy |
>
> Egyik sem változtatja meg az eredeti tömböt. Láncolhatók: az egyik eredményén hívod a következőt.

```js
const ranking = records
  .filter((record) => record.score > 25000)
  .toSorted((a, b) => a.name.localeCompare(b.name, "hu"))
  .map((record, index) => `${index + 1}. ${record.name}`);

console.log(ranking.join("\n"));
```

```text
1. Áron
2. Bence
3. Zsófi
```

> **Új elem: rendezés**
>
> A rendezőfüggvény két elemet kap. Ha negatív számot ad, az `a` kerül előre, ha pozitívat, a `b`.
>
> - számok, növekvő: `(a, b) => a - b`, csökkenő: `(a, b) => b - a`
> - szövegek: `a.localeCompare(b, "hu")`, így az ékezetes betűk is a helyükre kerülnek
>
> A régebbi `sort` ugyanez, de az **eredeti** tömböt rendezi át. Függvény nélkül mindkettő szövegként hasonlít: a 10 a 9 elé kerül.

## Mit ír ki?

1. ```js
   const numbers = [3, 1, 2];
   const sorted = numbers.toSorted();
   numbers.push(0);
   console.log(numbers, sorted);
   ```

2. ```js
   const result = [1, 2, 3, 4]
     .filter((x) => x % 2 === 0)
     .map((x) => x * 10);
   console.log(result);
   ```

3. ```js
   console.log([10, 9, 1].toSorted());
   ```

## Gyakorló feladatok

### 3/1. Könyvespolc ★★☆

**Kapott fájl:** [`files/03-1-library`](files/03-1-library): [`data.js`](files/03-1-library/data.js), benne a `books` tömbbel. Az oldaladba a `script.js` **elé** tedd be ezt is, ugyanolyan `<script>` sorral.

```text
Könyvek száma: 6
Oldalak összesen: 1490
Egy elolvasott könyv átlagosan: 204 oldal
A legrégebbi: Őszi leltár (1974)
Van 500 oldalnál hosszabb? van
Még olvasatlan:
Egy medve feljegyzései
Hét perc szünet
Őszi leltár
```

1. Minden adatot tömbművelet számoljon ki, `for` ciklus nélkül.
2. Az átlag csak az elolvasott könyveké.
3. A cím szerinti rendezés a magyar ábécét kövesse: az „Ő” az „O” környékén van, nem a „Z” után.
4. A `books` tömb a program végén ugyanolyan sorrendű, mint az elején. Írasd ki, és ellenőrizd.

### 3/2. Kosár ★★☆

Egy írószerbolt kosara tömb, benne objektumokkal: név, egységár, darabszám.

```js
add("ceruza", 150);
add("füzet", 420);
add("ceruza", 150);
add("radír", 200);
remove("radír");
remove("körző");
```

Ezután a kosár kiírva:

```text
Nincs a kosárban: körző
2 db ceruza: 300 Ft
1 db füzet: 420 Ft
Összesen: 720 Ft
```

1. Az `add` meglévő árunál csak a darabszámot növeli.
2. A `remove` egy darabot vesz ki. Ha elfogyott, a tétel is eltűnik.
3. A végösszeget külön függvény **számolja**, ne tárold egy változóban. Miért biztonságosabb így?

## Összefoglalás

- Tömb: sorrend, objektum: nevek. A webes adat többnyire tömb, benne objektumokkal.
- `map`: átalakít, `filter`: válogat, `find`: keres, `reduce`: egyetlen értéket számol.
- `toSorted((a, b) => a - b)`: rendezett másolat.
- Egyik sem bántja az eredeti tömböt.
