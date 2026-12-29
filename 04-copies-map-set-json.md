# 4. Másolatok, `Map`, `Set`, JSON

| | |
|---|---|
| **Témakör** | szétbontás, `...`, másolás, `Map`, `Set`, JSON |
| **Előfeltétel** | 3. fejezet |
| **Törzsfeladatok** | 4.1–4.3. |
| **Becsült idő** | 90 perc |

Négy eszköz az adatok kezeléséhez. Az első, a másolás, a keretrendszerekben mindennapos lesz.

## 4.1. Szétbontás és terjesztés

```js
const record = { name: "Lili", machine: "Labi 8", score: 24900 };

const { name, score } = record;
console.log(name, score);

const [winner, second] = ["Zsófi", "Bence", "Áron"];
console.log(winner, second);

const updated = { ...record, score: 25500 };
console.log(updated);
console.log(record.score);

const all = [...["a", "b"], "c"];
console.log(all, Math.max(...[4, 9, 2]));
```

```text
Lili 24900
Zsófi Bence
{ name: 'Lili', machine: 'Labi 8', score: 25500 }
24900
[ 'a', 'b', 'c' ] 9
```

> **Új elem: szétbontás (destructuring) és `...`**
>
> - `const { name, score } = record`: két tulajdonság két változóba. Paraméterben is használható: `({ name }) => name`.
> - `{ ...record, score: 25500 }`: **másolat**, egyetlen eltéréssel. Az eredeti nem változik.
> - `[...list, item]`: új tömb, a végén egy elemmel.
> - `{ name, score }`: ha a változó neve és a tulajdonságé megegyezik, elég egyszer leírni.

Miért fontos a másolat? Nézd meg ezt:

```js
const a = { score: 100 };
const b = a;
b.score = 999;
console.log(a.score);

const c = { ...a };
c.score = 1;
console.log(a.score);
```

```text
999
999
```

A `b = a` nem másol: a két név **ugyanarra** az objektumra mutat. Ezért ad új objektumot az Angular és a többi keretrendszer is minden változtatáskor: a régi és az új összehasonlításából tudja, mit kell újrarajzolnia. A `...` csak az első szintet másolja; ha teljesen önálló másolat kell, `structuredClone(a)`.

## 4.2. `Map` és `Set`

```js
const scores = [
  ["Labi 8", 31400],
  ["Neon Rali", 27200],
  ["Labi 8", 24900],
];

const best = new Map();
for (const [machine, score] of scores) {
  best.set(machine, Math.max(score, best.get(machine) ?? 0));
}
console.log(best.get("Labi 8"), best.size);

const unique = new Set(scores.map(([machine]) => machine));
console.log([...unique]);
```

```text
31400 2
[ 'Labi 8', 'Neon Rali' ]
```

> **Új elem: `Map`, `Set`**
>
> - `Map`: kulcs–érték párok, bármi lehet kulcs. `set`, `get`, `has`, `delete`, `size`.
> - `Set`: halmaz, minden csak egyszer lehet benne. `add`, `has`, `delete`, `size`. A leggyakoribb használata: ismétlődések kiszűrése, `[...new Set(tömb)]`.

## 4.3. JSON

```js
const record = { name: "Zsófi", score: 31400, tags: ["rekord"] };

const text = JSON.stringify(record);
console.log(text, typeof text);

const back = JSON.parse(text);
console.log(back.tags[0]);
```

```text
{"name":"Zsófi","score":31400,"tags":["rekord"]} string
rekord
```

> **Új elem: JSON**
>
> A **JSON** (JavaScript Object Notation) szöveg, amely adatot ír le. A programok ezen a formán beszélgetnek egymással, bármilyen nyelven írták őket.
>
> - A kulcsok **mindig idézőjelben** vannak, és csak dupla idézőjel jó.
> - Nincs benne függvény, megjegyzés és záró vessző.
> - `JSON.stringify(érték)`: szöveggé alakít, `JSON.parse(szöveg)`: vissza. Hibás szövegnél a `parse` kivételt dob.

## Mit ír ki?

1. ```js
   const list = [5, 8];
   const copy = list;
   copy.push(13);
   console.log(list.length, list === copy);
   ```

2. ```js
   const { name = "névtelen", age } = { age: 14 };
   console.log(name, age);
   ```

## Gyakorló feladatok

### 4/1. Melyik szó a leggyakoribb? ★★☆

```js
const text = "A macska alszik. A kutya nézi, hogy a macska alszik. A macska tudja, hogy a kutya nézi.";
```

```text
a: 5
macska: 3
alszik: 2
Különböző szavak: 7
```

1. Kisbetűsítsd, vedd ki az írásjeleket (`replaceAll(".", "")`), és darabold szavakra.
2. A számláláshoz `Map` kell: a kulcs a szó, az érték a darabszám.
3. A `Map`-et szétterjesztve (`[...counts]`) tömböt kapsz, azt már tudod rendezni.
4. A harmadik helyen holtverseny van. Hányan osztoznak rajta, és miért pont az „alszik” jelent meg?

### 4/2. Közös kedvencek ★☆☆

```js
const anna = ["sakk", "foci", "képregény", "foci", "pizza"];
const gergo = ["pizza", "gördeszka", "sakk", "horgászat"];
```

```text
Közös: sakk, pizza
Csak Anna: foci, képregény
Összesen hányféle: 6
Egyezés: 33%
```

Mindkét listából készíts `Set`-et. Az egyezés: a közösek száma osztva az összes különbözővel. Cseréld ki a saját és a padtársad listájára!

### 4/3. Bodza elköltözik ★★☆

```js
const text = '{ "name": "Bodza", "age": 3, "owner": { "name": "Emma", "city": "Győr" } }';
```

1. Alakítsd objektummá, és készíts belőle **másolatot**, amelyben a macska egy évvel idősebb, a gazdája pedig Pécsen lakik.
2. Az eredeti nem változhat, a benne lévő `owner` sem. Az első két sor ezt mutatja meg.
3. A végén a másolatot írd ki JSON-ként, két szóközzel behúzva: `JSON.stringify(érték, null, 2)`.

```text
3 Győr
4 Pécs
{
  "name": "Bodza",
  "age": 4,
  "owner": {
    "name": "Emma",
    "city": "Pécs"
  }
}
```

## Összefoglalás

- `const { name } = obj`: szétbontás.
- `{ ...régi, változás }`, `[...lista, új]`: másolat, egy eltéréssel.
- `Map`: kulcs és érték, `Set`: mindenből egy.
- `JSON.stringify` és `JSON.parse`: adatból szöveg, szövegből adat.
