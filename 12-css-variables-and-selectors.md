# 12. CSS-változók, szelektorok, álelemek

| | |
|---|---|
| **Témakör** | egyéni tulajdonságok, `:nth-child`, `:not`, attribútumszelektor, `::before`, `::after` |
| **Előfeltétel** | az alapjegyzet 7–14. fejezete; JavaScript nem kell hozzá |
| **Törzsfeladatok** | 12.1–12.3. |
| **Becsült idő** | 90 perc |
| **Mintakód** | [`samples/ch12`](samples/ch12) |

A következő két fejezet CSS: azok a részek, amelyek az alapvizsgához nem kellenek, a szakmában viszont mindennaposak. **Bármikor elővehetők**, akár az 1. fejezet előtt is.

![A rekordtábla: lila színátmenetes háttér, csíkos lista, csillag az első helyezett előtt](img/ch12.png)

**Innen indulj:** a kész HTML ([`samples/ch12/index.html`](samples/ch12/index.html)) és az alap stílus. Új `style.css` fájlba másold át ezt a három részt, a többit a fejezetben írod hozzá:

- az alaphelyzet és az elrendezés: [`samples/ch12/style.css`, 10–53. sor](samples/ch12/style.css#L10-L53);
- az egér alatti sor és a linkek: [`samples/ch12/style.css`, 72–78. sor](samples/ch12/style.css#L72-L78);
- a gomb: [`samples/ch12/style.css`, 85–93. sor](samples/ch12/style.css#L85-L93).

A színek csak a 12.1. rész után lesznek a helyükön, mert a változókat ott adod meg.

## 12.1. Változók

**Cél:** ha a megrendelő más sárgát szeretne, egyetlen sort kelljen átírni.

```css
:root {
  --dark: #1b1b3a;
  --accent: #ff6b35;
  --gold: #ffd166;
}
```

> **Új elem: egyéni tulajdonság (CSS-változó)**
>
> - Két kötőjellel kezdődő nevet adsz meg: `--gold: #ffd166;`.
> - Így használod: `color: var(--gold);`.
> - A `:root` a `<html>` elem, ezért az itt megadott változó mindenhol elérhető.
> - Bármelyik elemen felülírhatod: ott és a leszármazottaiban az új érték lesz érvényes.
>
> A Bootstrap is így működik belül: a `data-bs-theme="dark"` egyszerűen más értéket ad a változóinak.

> **Jó tudni: preprocesszor**
>
> A CSS-változók előtt ezt a feladatot **preprocesszorral** oldották meg. A legismertebb a **Sass**: egy bővített nyelven (`.scss`) írsz, abban vannak változók, egymásba ágyazott szabályok, újrahasznosítható darabok, és egy program alakítja át közönséges CSS-re. A Bootstrap forrása is Sass. Ma már sok mindent tud a CSS maga is, de munkahelyen szinte biztosan találkozol vele.

## 12.2. További szelektorok

```css
.records li:nth-child(odd) {
  background-color: rgb(255 255 255 / 10%);
}
```

```css
.records li:first-child {
  color: var(--gold);
  font-weight: 700;
}
```

Mindkettő a `.records li:hover` szabály **elé** kerüljön. A `:nth-child(odd)` és a `:hover` egyforma erős, ezért a későbbi győz: fordított sorrendben a csíkos sorok nem világosodnának ki az egér alatt.

> **Új elem: szerkezeti és attribútumszelektorok**
>
> | Szelektor | Kire hat? |
> |---|---|
> | `li:first-child`, `li:last-child` | a szülője első, utolsó gyereke |
> | `li:nth-child(3)` | a harmadik |
> | `li:nth-child(even)`, `(odd)` | minden páros, páratlan |
> | `li:nth-child(3n)` | minden harmadik |
> | `li:not(.done)` | amelyikre a zárójeles szelektor **nem** igaz |
> | `h2 + p` | a `h2` után **közvetlenül** következő testvér |
> | `h2 ~ p` | a `h2` utáni összes `p` testvér |
> | `a[target]` | amelyiknek van ilyen attribútuma |
> | `input[type="email"]` | pontosan ez az érték |
> | `a[href^="https"]`, `a[href$=".pdf"]` | így kezdődik, így végződik |
> | `a[href*="wiki"]` | tartalmazza |

## 12.3. Álelemek

**Cél:** csillag az első helyezett előtt, „(PDF)” felirat a dokumentumra mutató link után.

```css
.records li:first-child::before {
  content: "★";
  margin-right: 0.5rem;
}
```

```css
a[href$=".pdf"]::after {
  content: " (PDF)";
}
```

> **Új elem: `::before` és `::after`**
>
> Az **álelem** (pseudo-element) olyan darab, amely nincs a HTML-ben: a CSS teszi az elem tartalma elé, illetve után. A `content` **kötelező**, akkor is, ha üres (`""`). Két kettősponttal írjuk, így különbözik az álosztálytól (`:hover`).
>
> Van `::first-letter` (első betű), `::selection` (a kijelölt szöveg) és `::placeholder` (űrlapmező halvány szövege) is.
>
> Fontos információt ne ide írj: nem lehet kijelölni, és nem minden képernyőolvasó mondja ki.

## Mit látsz?

Hány elem lesz piros, és melyik?

```css
.list li:nth-child(2n):not(.sold) {
  color: red;
}
```

```html
<ul class="list">
  <li>egy</li>
  <li>kettő</li>
  <li>három</li>
  <li class="sold">négy</li>
  <li>öt</li>
  <li>hat</li>
</ul>
```

## Gyakorló feladatok

### 12/1. Sakktábla ★★★

**Kapott fájl:** [`files/12-1-chessboard`](files/12-1-chessboard): [`index.html`](files/12-1-chessboard/index.html), benne 64 üres `div`

![Sakktábla: nyolcszor nyolc mező, a bal felső világos](img/t12-1.png)

1. A HTML-hez nem nyúlhatsz, osztályt sem adhatsz a mezőknek.
2. A mezők mérete és a két szín változó, a `:root`-ban.
3. A `:nth-child(even)` csíkokat ad, nem sakktáblát. A minta 16 mezőnként ismétlődik: a `:nth-child(16n + 2)` a 2., 18., 34.… mezőt jelenti.
4. Változtasd meg a méretet egyetlen helyen: a tábla egésze kövesse.

### 12/2. Beszédes linkek ★★☆

**Kapott fájlok:** [`files/12-2-link-marks`](files/12-2-link-marks): [`index.html`](files/12-2-link-marks/index.html), [`script.js`](files/12-2-link-marks/script.js) (a gomb a `<html>` elemre teszi a `dark` osztályt)

![Linklista: külső linknél nyíl, a PDF-eknél felirat, az e-mail előtt boríték](img/t12-2.png)

1. A `https`-sel kezdődő linkek után nyíl, a PDF-ek után „(PDF)”, az e-mail-cím előtt boríték áll. Osztályt nem adhatsz nekik.
2. Az utolsó link külső **és** PDF. Melyik jel látszik, és miért csak az egyik?
3. A listaelemek között szaggatott vonal van, az utolsó után nincs.
4. A címsor után közvetlenül álló bekezdés nagyobb.
5. A sötét téma csak **három változót** ír felül.

## Összefoglalás

- `--név` és `var(--név)`: egy érték, egy helyen.
- `:nth-child()`, `:not()`, `[attribútum]`: szelektor osztálynév nélkül.
- `::before`, `::after`: díszítés a HTML bővítése nélkül; a `content` kötelező.
