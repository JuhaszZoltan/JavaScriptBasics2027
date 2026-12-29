# 9. Hibakezelés és hibakereső

| | |
|---|---|
| **Témakör** | kivétel, `throw`, `try`–`catch`–`finally`, töréspont, hibaüzenetek |
| **Előfeltétel** | 8. fejezet |
| **Törzsfeladatok** | 9.1–9.2. |
| **Becsült idő** | 90 perc |
| **Mintakód** | [`samples/ch09`](samples/ch09) |

Az előző fejezet dobogója hibás adatnál csendben a konzolba ír. Most üzenet lesz belőle, és megtanulsz a program belsejébe nézni.

![A dobogó: két felvett rekord, és a hibás harmadik után a hibaüzenet](img/ch09.png)

## 9.1. Ha valami nem sikerül

**Cél:** a hibás adat ne állítsa le a programot, hanem üzenet legyen belőle.

A `storage.js` sérült mentés esetén is ad listát:

```js
const key = "podium";

export function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch (error) {
    console.warn("Sérült mentés, üres listával indulunk.", error);
    return [];
  }
}
```

A `main.js` űrlapkezelőjében a rekord felvétele a `try` blokkba kerül. Ami a `RecordList`-ben kivétel volt, itt üzenet lesz:

```js
try {
  list.add(data.get("name"), data.get("machine"), Number(data.get("score")));
  message.textContent = `${list.count} rekord van a listán.`;
  form.reset();
  render();
} catch (error) {
  message.textContent = error.message;
}
```

> **Új elem: kivétel**
>
> - `throw new Error("üzenet")`: „ezt így nem tudom megcsinálni”. A függvény azonnal megszakad.
> - `try { … } catch (error) { … }`: ha a `try` bármelyik sora kivételt dob, a `catch` fut le. Az `error.message` a szöveg, az `error.name` a fajtája.
> - `finally { … }`: mindenképp lefut, akár volt hiba, akár nem.
> - Ha senki nem kapja el, a program ott megáll, és a konzolba piros üzenet kerül.
>
> Csak ott kapd el, ahol **kezdeni is tudsz vele valamit**. Az üres `catch { }` a legrosszabb: a hiba megtörtént, csak nem tudsz róla.

```js
function parse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log(error.name);
    return null;
  } finally {
    console.log("kész");
  }
}

console.log(parse('{"score": 5}'));
console.log(parse("{score: 5}"));
```

```text
kész
{ score: 5 }
SyntaxError
kész
null
```

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Üres névvel próbálod. | „A név nem lehet üres.”, a lista nem változik. |
| A pontszám `-5`. | „A pontszám pozitív egész szám legyen.” |
| A konzolba beírod: `localStorage.setItem("podium", "{hibás")`, és frissítesz. | Az oldal elindul, a konzolban figyelmeztetés. Töröld a kulcsot! |

**Továbbfejlesztési lehetőség:** a `storage.js` csak betölt. Írj bele `save` függvényt, és hívd meg minden felvétel után. (Honnan veszi majd a rekordokat, ha a mező privát?)

## 9.2. A hibakereső

A `console.log` jó barát, de van jobb: megállíthatod a programot, és körülnézhetsz benne.

**Cél:** végignézed, mi történik egy rekord felvételekor.

1. **F12**, *Sources* fül, bal oldalt válaszd ki a `records.js` fájlt.
2. Kattints az `if (name.trim() === "")` sor sorszámára. Kék jel kerül rá: ez a **töréspont** (breakpoint).
3. Vegyél fel egy rekordot. A program a sornál **megáll**.
4. Jobb oldalt, a *Scope* alatt látod a változók értékét. Az egeret egy név fölé is viheted.
5. Lépkedj: **F10** a következő sor, **F11** belép a függvénybe, **F8** tovább a következő töréspontig.

> **Új elem: hogyan olvass hibaüzenetet?**
>
> ```text
> Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
>     at main.js:18:41
> ```
>
> - `TypeError`: a fajtája. Olyat kértél egy értéktől, amit nem tud.
> - `null`: a keresett elem nincs meg. Elírt szelektor, vagy túl korán futott a program.
> - `main.js:18:41`: fájl, sor, oszlop. Kattints rá.
>
> | Üzenet | Többnyire |
> |---|---|
> | `… is not defined` | elírt név, vagy lemaradt az `import` |
> | `… is not a function` | zárójel olyan után, ami nem függvény; elírt metódusnév |
> | `Assignment to constant variable` | `const`-nak adtál új értéket |
> | `Unexpected token` | hiányzó zárójel, vessző, idézőjel; nézd az előző sort is |

## Mit ír ki?

1. ```js
   function risky(x) {
     if (x === 0) {
       throw new Error("nulla");
     }
     console.log("osztás");
     return 10 / x;
   }

   try {
     console.log(risky(5));
     console.log(risky(0));
     console.log("ez is lefut?");
   } catch (error) {
     console.log("hiba:", error.message);
   }
   ```

## Gyakorló feladatok

### 9/1. Borravaló ★★☆

A program szerzője szerint „tegnap még működött”. Négy hiba van benne.

**Kapott fájlok:** [`files/09-1-tip-errors`](files/09-1-tip-errors): [`index.html`](files/09-1-tip-errors/index.html), [`script.js`](files/09-1-tip-errors/script.js)

![Számla 4000 Ft, két ember, az eredmény fejenként 2200 Ft](img/t09-1.png)

1. Az első kettőt a konzol megmutatja. Olvasd el az üzenetet, mielőtt átírsz bármit.
2. A harmadiknál nincs hibaüzenet, csak rossz szám. Tegyél töréspontot az összeadás sorára, és nézd meg a változók **típusát**.
3. A negyedik csak bizonyos adatnál jön elő. Milyennél?
4. Mindegyikhez írj a kódba egy megjegyzést: mi volt a baj?

### 9/2. Hiányos lista ★★☆

**Kapott fájl:** [`files/09-2-line-reader`](files/09-2-line-reader): [`script.js`](files/09-2-line-reader/script.js)

Az állatorvos listájában soronként egy állat van: név, faj, kor. Akadnak hibás sorok.

```text
2. sor kimarad: a kor nem egész szám: hét
3. sor kimarad: 3 adat helyett 1 van
5. sor kimarad: hiányzik a név
Beolvasva: 2
Bodza (3), Hápi (2)
```

1. A `parseLine(line)` egyetlen sort alakít objektummá, és kivételt dob, ha nem lehet.
2. A ciklus elkapja, kiírja a sor számát és az okát, majd **folytatja** a következővel.
3. Miért jobb, hogy a `parseLine` nem ír a konzolba?

## Összefoglalás

- `throw` jelez, `try`–`catch` kezel, `finally` mindig lefut.
- Ott kapd el a hibát, ahol kezdeni is tudsz vele valamit.
- Hibaüzenet: fajta, szöveg, fájl és sor. Kattints rá.
- Töréspont: megállsz, és megnézed, mi van a változókban.
