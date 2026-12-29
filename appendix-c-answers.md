# C függelék: válaszok

A „Mit ír ki?”, „Mit látsz?” és a „Kapott …” részek válaszai. A gyakorló feladatokhoz nincs megoldás: azoknál több jó út is van.

## C.1. Kimenetek

**1. Értékek, műveletek, feltételek**, 1. kérdés

```text
7 5
```

**1. Értékek, műveletek, feltételek**, 2. kérdés

```text
22 4 42
```

**2. Ciklusok és függvények**, 1. kérdés

```text
nagy
ide is eljut
undefined
```

**2. Ciklusok és függvények**, 2. kérdés

```text
0
3
9
```

**3. Tömbök és objektumok**, 1. kérdés

```text
[ 3, 1, 2, 0 ] [ 1, 2, 3 ]
```

**3. Tömbök és objektumok**, 2. kérdés

```text
[ 20, 40 ]
```

**3. Tömbök és objektumok**, 3. kérdés

```text
[ 1, 10, 9 ]
```

**4. Másolatok, `Map`, `Set`, JSON**, 1. kérdés

```text
3 true
```

**4. Másolatok, `Map`, `Set`, JSON**, 2. kérdés

```text
névtelen 14
```

**8. Modulok és osztályok**

```text
2 1
```

**9. Hibakezelés és hibakereső**

```text
osztás
2
hiba: nulla
```

**10. Aszinkron kód és `fetch`**, 1. kérdés

```text
A
B
C
D
```

**10. Aszinkron kód és `fetch`**, 2. kérdés

```text
nincs net
vége
```

**10. Aszinkron kód és `fetch`**, 3. kérdés

```text
true 101
```

## C.2. A többi kérdés

**1. fejezet, Kapott program.** Az `age` szöveg, ezért a `=== 12` hamis: `Number(age)` kell, vagy szám az elején. Az `isMember` értéke a `"false"` **szöveg**, az pedig nem üres, tehát igaznak számít: `const isMember = false;`.

**2. fejezet, Kapott program.** A `const income` nem kaphat új értéket: `let` kell. A `<=` miatt a ciklus eggyel tovább fut, a `visitors[3]` értéke `undefined`, és az összeg `NaN` lesz: `<` kell.

**5. fejezet, Mit ír ki?** `3`, `0`, majd `&lt;b&gt;három&lt;/b&gt;`. A `textContent` szövegként tette be, ezért HTML-ként kiolvasva a kisebb jel helyén karakterhivatkozás áll.

**6. fejezet, Kapott program.** A `setup()` minden kattintáskor újabb eseménykezelőt köt ugyanarra a gombra. A belső `setup()` hívást kell törölni.

**7. fejezet, Kapott űrlap.** A címke `for` értéke (`nev`) nem egyezik a mező azonosítójával (`name`). A szövegmezőnek nincs `name` attribútuma, ezért nem küldi el. A két választógomb `name`-je különböző, így mindkettő bejelölhető. A „Mégse” gomb is elküldi az űrlapot: `type="button"` kell.

**10. fejezet, Kapott program.** A `fetch` elől hiányzik az `await`, a `json` után pedig a zárójel, és elé is `await` kell: `const machines = await response.json();`.

**11. fejezet, Melyik státuszkód?** 1) `404`: ilyen azonosító nincs. 2) `400`: a név üres. 3) Először `204`, másodszorra `404`: már nincs mit törölni. 4) `404`: a cím hibás, `records` kellene.

**12. fejezet, Mit látsz?** Kettő: „kettő” és „hat”. A negyedik páros, de eladva.

**13. fejezet, Mit látsz?** Az egér alatt a szín egy másodperc alatt vált át, a gomb viszont azonnal megnő: a `transition` csak a háttérszínre vonatkozik. Visszafelé ugyanígy. Ha a `transition` a `:hover`-ben állna, az egér elvitelekor a szín is azonnal visszaugrana.
