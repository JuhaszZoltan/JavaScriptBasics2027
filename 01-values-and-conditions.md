# 1. Értékek, műveletek, feltételek

| | |
|---|---|
| **Témakör** | változók, típusok, műveletek, sablonszöveg, elágazás |
| **Előfeltétel** | az [alapjegyzet](https://github.com/JuhaszZoltan/WebBasics2027) 18. fejezete (`script`, konzol); ha más nyelven már programoztál, gyorsabban haladsz |
| **Törzsfeladatok** | 1.1–1.3. |
| **Becsült idő** | 90–120 perc |

Az első négy fejezetben nem lesz weboldal: a nyelvet tanulod, a konzolban.

**Így próbáld ki a példákat:** hozz létre egy oldalt egy `<script src="script.js" defer></script>` sorral, a kódot írd a `script.js`-be, és nézd a konzolt (**F12**). Rövid próbához a konzolba is gépelhetsz. Két egyforma nevű `const` egy fájlban hiba, és ilyenkor semmi nem fut le: ha egy név újra előkerül, kezdj üres fájllal. A kódok alatt az látható, ami a konzolban megjelenik; a tömböket és az objektumokat a te böngésződ kicsit másképp, lenyithatóan rajzolja.

## 1.1. Változók és típusok

```js
const machine = "Labi 8";
let score = 31400;
let isRecord = true;

score = score + 100;

console.log(machine, score, isRecord);
console.log(typeof machine, typeof score, typeof isRecord);
```

```text
Labi 8 31500 true
string number boolean
```

> **Új elem: `const`, `let`**
>
> - `const`: nem kaphat új értéket. **Ezt használd alapból.**
> - `let`: változhat.
> - `var`: a régi forma. Másképp látszik a blokkokon kívül, és könnyű vele hibázni. Régi kódban olvasd, újba ne írd.
>
> A `const` és a `let` csak abban a `{ }` blokkban látszik, amelyikben létrehozták. A `var` kilóg belőle, az egész függvényben él.
>
> A típust nem kell kiírni, az értékből derül ki. A nevek angolul, `camelCase` alakban: `bestScore`, `isRecord`.

| Típus | Példa | Megjegyzés |
|---|---|---|
| `number` | `42`, `3.14`, `-7` | nincs külön egész és tört |
| `string` | `"Labi"`, `'Labi'` | szöveg |
| `boolean` | `true`, `false` | igaz, hamis |
| `undefined` | `let x;` | még nincs értéke |
| `null` | `null` | szándékosan üres |
| `object` | `{ … }`, `[ … ]` | összetett érték, a 3. fejezet témája |

## 1.2. Műveletek, szöveg

> **Új elem: a `Math` és a műveletek sorrendje**
>
> - `+`, `-`, `*`, `/`, `%` (maradék), `**` (hatvány); rövidítve: `x += 5`, `x++`.
> - A sorrend a matematikából ismert: előbb `**`, aztán `*`, `/`, `%`, aztán `+`, `-`, utánuk az összehasonlítások, majd `&&`, végül `||`. Ha nem vagy biztos benne, tedd ki a zárójelet.
> - A `Math` a kész matematikai műveletek gyűjteménye: `Math.floor` (lefelé kerekít), `Math.ceil` (felfelé), `Math.round`, `Math.max`, `Math.abs`, `Math.random` (0 és 1 közötti véletlen szám).
> - Kockadobás: `Math.floor(Math.random() * 6) + 1`.

```js
console.log(7 / 2, 7 % 2, 2 ** 10);
console.log(Math.floor(3.7), Math.round(3.5), Math.max(4, 9, 2));

const name = "Zsófi";
const points = 31400;
console.log(`${name} eredménye: ${points} pont, ami ${points / 200} zseton.`);

console.log(name.length, name.toUpperCase(), name.toLowerCase(), name.includes("só"));
console.log("Neon Rali".split(" "), "  szóköz  ".trim());
```

```text
3.5 1 1024
3 4 9
Zsófi eredménye: 31400 pont, ami 157 zseton.
5 ZSÓFI zsófi true
[ 'Neon', 'Rali' ] szóköz
```

> **Új elem: sablonszöveg (template literal)**
>
> A `` ` `` jelek (backtick) közé írt szövegben a `${…}` helyére a kifejezés értéke kerül, és több soros is lehet. Magyar billentyűzeten: **AltGr+7**, sok gépen utána szóköz. Felváltja a `"…" + változó + "…"` összefűzést.

A `split` eredménye tömb, erről a 3. fejezetben lesz szó.

Ha szöveget olvasol be, például egy űrlapmezőből, az akkor is szöveg, ha szám van benne:

```js
console.log("5" + 3);
console.log(Number("5") + 3);
console.log(Number("öt"), Number(""));
console.log(Number.parseInt("42px"));
```

```text
53
8
NaN 0
42
```

Az első sor a leggyakoribb kezdő hiba. A `NaN` jelentése: „nem szám” (not a number).

## 1.3. Feltételek

```js
const age = 13;

if (age < 8) {
  console.log("Még nem nevezhetsz.");
} else if (age < 18) {
  console.log("Ifjúsági kategória.");
} else {
  console.log("Felnőtt kategória.");
}

const ticket = age < 14 ? "gyerek" : "teljes árú";
console.log(ticket);
```

```text
Ifjúsági kategória.
gyerek
```

> **Új elem: összehasonlítás, logika, feltételes kifejezés**
>
> - `===` egyenlő, `!==` nem egyenlő, `<`, `<=`, `>`, `>=`.
> - `&&` és, `||` vagy, `!` nem.
> - `feltétel ? ha igaz : ha hamis`: egyetlen értékhez rövidebb, mint az `if`. Ne ágyazd egymásba.
>
> **Mindig három egyenlőségjel.** A kettő (`==`) előbb átalakítja az értékeket, meglepő eredménnyel.

```js
console.log(5 == "5", 5 === "5");
console.log(0 == "", 0 === "");
```

```text
true false
true false
```

> **Új elem: igaznak és hamisnak számító értékek**
>
> Feltételben bármi állhat. **Hamisnak** (falsy) számít: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Minden más igaz (truthy), az üres tömb is. Ezért működik az `if (name) { … }`: „ha van neve”.

> **Új elem: `??` és `?.`**
>
> - `a ?? b`: ha az `a` értéke `null` vagy `undefined`, akkor `b`. A `||` a 0-t és az üres szöveget is lecserélné.
> - `a?.b`: ha az `a` nincs, az eredmény `undefined`, nem hiba.

```js
const player = { name: "Bence", bonus: 0 };
console.log(player.bonus || 100, player.bonus ?? 100);
console.log(player.team?.name ?? "nincs csapata");
```

```text
100 0
nincs csapata
```

Több lehetséges értéknél a `switch` olvashatóbb. A `break` ne maradjon le, különben a következő ág is lefut:

```js
const day = "szombat";

switch (day) {
  case "hétfő":
  case "kedd":
    console.log("zárva");
    break;
  case "szombat":
    console.log("10–23");
    break;
  default:
    console.log("15–21");
}
```

```text
10–23
```

## Mit ír ki?

1. ```js
   let a = 5;
   let b = a;
   a = 7;
   console.log(a, b);
   ```

2. ```js
   console.log("2" + 2, "2" * 2, 2 + 2 + "2");
   ```

## Kapott program

A program eldönti, kinek jár kedvezmény, mégis mindenkinek ugyanazt írja ki. Két hiba van benne.

```js
const age = "12";
const isMember = "false";

if (age === 12) {
  console.log("gyerekjegy");
} else if (isMember) {
  console.log("tagsági kedvezmény");
} else {
  console.log("teljes ár");
}
```

## Gyakorló feladatok

A feladatok önállóak: bármelyiket kihagyhatod. A csillag a nehézség: ★☆☆ a fejezet anyagának egyenes alkalmazása, ★★★ fejtörő. Ahol kimenetet látsz, a tiéd is pontosan ilyen legyen.

### 1/1. Vidámpark ★☆☆

A belépő 2400 Ft. Hat év alatt ingyenes, 6–13 évesen 1200 Ft, 65 éves kortól 900 Ft. Hétvégén minden 20%-kal drágább.

A program elején két érték áll: `age` és `isWeekend`. Írja ki a jegy árát, és próbáld ki minddel:

| `age` | `isWeekend` | Elvárt kimenet |
|---|---|---|
| 14 | `true` | `14 éves, hétvége: 2880 Ft` |
| 13 | `false` | `13 éves, hétköznap: 1200 Ft` |
| 5 | `true` | `5 éves, hétvége: 0 Ft` |
| 65 | `false` | `65 éves, hétköznap: 900 Ft` |

Miért pont ezekkel az életkorokkal érdemes próbálkozni?

### 1/2. Visszajáró ★★☆

Egy italautomata 200, 100, 50 és 10 forintost tud visszaadni, mindig a lehető legkevesebb érmével. Az `amount` a visszajáró összege.

```text
765 Ft visszajáró:
200-as: 3, 100-as: 1, 50-es: 1, 10-es: 1
5 Ft a gépben maradt. Bocs!
```

1. Az osztás egész részét és a maradékot használd.
2. Az utolsó sor csak akkor jelenjen meg, ha tényleg maradt valami. Próbáld ki 760-nal.

### 1/3. Köszönés napszak szerint ★☆☆

Az `hour` egy egész szám 0-tól 23-ig, a `nickname` egy név vagy `null`.

1. 5 órától „Jó reggelt”, 10-től „Szép napot”, 18-tól „Jó estét”, 22-től hajnali 5-ig „Menj aludni”. A kezdő óra már az új köszönéshez tartozik: 10-kor „Szép napot”.
2. Ha nincs név, „idegen” álljon a helyén. Egyetlen műveleti jel elég hozzá.

```text
Jó reggelt, idegen!
```

## Összefoglalás

- `const` alapból, `let`, ha változik, `var` soha.
- `===` és `!==`.
- `` `${…}` ``: szöveg értékekkel.
- A beolvasott érték szöveg: `Number(…)`.
- Hamisnak számít: `false`, `0`, `""`, `null`, `undefined`, `NaN`.
