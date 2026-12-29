# 2. Ciklusok és függvények

| | |
|---|---|
| **Témakör** | `for`, `for … of`, `while`, függvény, paraméter, hatókör, nyílfüggvény, callback |
| **Előfeltétel** | 1. fejezet |
| **Törzsfeladatok** | 2.1–2.3. |
| **Becsült idő** | 90–120 perc |

Ami ismétlődik, azt ciklusba, amit többször használsz, azt függvénybe teszed.

## 2.1. Ciklusok

```js
for (let i = 1; i <= 3; i++) {
  console.log(`${i}. zseton`);
}

for (const name of ["Labi 8", "Neon Rali"]) {
  console.log(name);
}

let money = 700;
while (money >= 200) {
  money -= 200;
}
console.log(`Maradt ${money} Ft.`);
```

```text
1. zseton
2. zseton
3. zseton
Labi 8
Neon Rali
Maradt 100 Ft.
```

> **Új elem: ciklusok**
>
> - `for (let i = 0; i < n; i++)`: ha a sorszám is kell.
> - `for (const x of lista)`: egy lista elemein megy végig. Ezt használod a legtöbbször. Szövegen is működik, ott betűnként.
> - `while (feltétel)`: amíg igaz. `do { … } while (feltétel)`: legalább egyszer lefut.
> - `break`: kilép a ciklusból, `continue`: a következő körre ugrik.
>
> A `for (const kulcs in objektum)` egy objektum **kulcsain** megy végig (3. fejezet). Tömbre ne használd.

## 2.2. Függvények

```js
function price(tokens, isStudent = false) {
  const full = tokens * 200;
  return isStudent ? full * 0.8 : full;
}

console.log(price(5));
console.log(price(5, true));
```

```text
1000
800
```

> **Új elem: függvény**
>
> - A zárójelben a **paraméterek** (parameter). Az `= false` alapértelmezett érték: ha nem adod meg, ezt kapja.
> - A `return` visszaadja az eredményt, és kilép. Nélküle `undefined` a visszatérési érték.
> - Ami a függvényen belül `const` vagy `let`, az kívülről nem látszik. Minden `{ }` blokk külön **hatókör** (scope).

> **Új elem: nyílfüggvény (arrow function)**
>
> ```js
> const double = (x) => x * 2;
> ```
>
> Rövidebb írásmód. Ha egyetlen kifejezés áll a nyíl után, a `return` és a kapcsos zárójel elhagyható. Több sornál mindkettő kell:
>
> ```js
> const label = (score) => {
>   const text = score > 30000 ? "rekord" : "szép";
>   return `${score}: ${text}`;
> };
> ```
>
> A függvény is érték: változóba teheted, és **átadhatod egy másik függvénynek**. Az ilyen átadott függvény a **callback**. Már használtad: `addEventListener("click", …)`.

## 2.3. Összerakva

**Cél:** a pontszámból csillagos értékelés.

```js
function stars(score, max = 5) {
  const count = Math.min(max, Math.floor(score / 6000));
  let text = "";
  for (let i = 0; i < max; i++) {
    text += i < count ? "★" : "☆";
  }
  return text;
}

for (const score of [31400, 19750, 4200]) {
  console.log(score, stars(score));
}
```

```text
31400 ★★★★★
19750 ★★★☆☆
4200 ☆☆☆☆☆
```

**Működés:** a függvény kiszámolja, hány csillag jár (legfeljebb öt), aztán végigmegy az öt helyen, és mindegyikre teli vagy üres csillagot tesz.

**Továbbfejlesztési lehetőségek:** negatív pontszámnál mi történik? Írd meg úgy is, hogy a szöveg `repeat` metódusát használod ciklus helyett.

## Mit ír ki?

1. ```js
   function test(x) {
     if (x > 10) {
       return "nagy";
     }
     console.log("ide is eljut");
   }
   console.log(test(20));
   console.log(test(5));
   ```

2. ```js
   for (let i = 0; i < 10; i += 3) {
     if (i === 6) {
       continue;
     }
     console.log(i);
   }
   ```

## Kapott program

A program a hét napjaihoz bevételt számol, de két helyen hibás. Az egyik hibaüzenetet ad, a másik csendben rosszul számol.

```js
const income = 0;
const days = ["szerda", "csütörtök", "péntek"];
const visitors = ["31", "28", "45"];

for (let i = 0; i <= days.length; i++) {
  income += visitors[i] * 3500;
}
console.log(income);
```

## Gyakorló feladatok

### 2/1. Bumm! ★☆☆

Számoltok körben egytől, de ami héttel osztható, vagy **van benne hetes**, a helyett „bumm”-ot kell mondani. Írd ki a sort 1-től 30-ig, soronként egy elemmel! A vége:

```text
26
bumm
bumm
29
30
```

Tipp: a `String(27)` szöveggé alakítja a számot, a szövegnek pedig van `includes` metódusa.

### 2/2. Oda-vissza ★★☆

Írj `isPalindrome(text)` függvényt: igaz, ha a szöveg visszafelé olvasva ugyanaz. A szóköz, az írásjel és a nagybetű nem számít.

```js
console.log(isPalindrome("görög"));
console.log(isPalindrome("Géza, kék az ég!"));
console.log(isPalindrome("Indul a görög aludni."));
console.log(isPalindrome("Pixelpince"));
```

```text
true
true
true
false
```

1. Bontsd három függvényre: az egyik csak a betűket hagyja meg, a másik megfordít, a harmadik összehasonlít.
2. Honnan tudod, hogy egy karakter betű? A betűnek van kis- és nagybetűs alakja, és a kettő **különbözik**.

### 2/3. Fenyőfa ★★☆

Írj `drawTree(height)` nyílfüggvényt! A `drawTree(5)` eredménye:

```text
    *
   ***
  *****
 *******
*********
    |
```

1. Papíron írd fel soronként a szóközök és a csillagok számát. Mi a szabály?
2. A `" ".repeat(4)` négy szóközt ad.
3. Mit rajzol a `drawTree(1)`? És a `drawTree(0)`? Ha nem tetszik, javítsd.

## Összefoglalás

- `for … of`: egy lista elemein, `for (let i …)`: ha a sorszám is kell, `while`: amíg igaz.
- A függvény paramétert kap, és a `return`-nel ad vissza értéket.
- `(x) => x * 2`: nyílfüggvény.
- A függvény érték, átadható: ez a callback.
