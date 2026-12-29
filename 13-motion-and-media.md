# 13. Mozgás, média, keresőbarát oldal

| | |
|---|---|
| **Témakör** | `transition`, `transform`, `@keyframes`, színátmenet, videó, beágyazás, `description` |
| **Előfeltétel** | 12. fejezet; JavaScript ehhez sem kell |
| **Törzsfeladatok** | 13.1–13.4. |
| **Becsült idő** | 90 perc |
| **Mintakód** | [`samples/ch13`](samples/ch13) |

Az előző fejezet rekordtáblája megmozdul.

![A rekordtábla: a kijelölt sor jobbra csúszva, alul forgó érme](img/ch13.png)

## 13.1. Átmenet és átalakítás

**Cél:** a sorok finoman elcsúsznak, ha fölöttük van az egér.

A 12. fejezet oldalát folytatod. Az átmenetek ideje is változó lesz, így egy helyen állítható:

```css
:root {
  --dark: #1b1b3a;
  --accent: #ff6b35;
  --gold: #ffd166;
  --speed: 0.25s;
}
```

```css
.records li {
  display: flex;
  padding: 0.75rem 1rem;
  transition: transform var(--speed), background-color var(--speed);
}
```

```css
.records li:hover {
  background-color: rgb(255 255 255 / 25%);
  transform: translateX(8px);
}
```

> **Új elem: `transition`**
>
> `transition: tulajdonság időtartam görbe késleltetés`. A változás nem ugrik, hanem végigmegy a köztes értékeken. Az **alapállapotra** kerül, nem a `:hover`-re: így visszafelé is lágy.
>
> A `display` és a legtöbb felsorolásszerű érték magától nem animálható, a számok és a színek igen.

> **Új elem: `transform`**
>
> | Függvény | Hatás |
> |---|---|
> | `translateX(8px)`, `translate(10px, 20px)` | eltolás |
> | `scale(1.08)` | nagyítás |
> | `rotate(-2deg)` | forgatás |
> | `skewX(10deg)` | döntés |
>
> A szomszédok nem mozdulnak el: a böngésző csak a képet alakítja át. Ezért gyors.

A gomb is mozdul. A `.button` szabályába kerül a `transition: transform var(--speed);` sor, alá pedig:

```css
.button:hover {
  transform: scale(1.08) rotate(-2deg);
}
```

> **Új elem: `outline` és a billentyűzet**
>
> Az `outline` olyan szegély, amely nem foglal helyet. A böngésző ezzel jelzi, hol jársz a **Tab** billentyűvel. Sokan kikapcsolják, mert csúnyának tartják: ezzel az egér nélkül böngészők eltévednek. Ne vedd le, **cseréld szebbre**:

```css
.button:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
```

## 13.2. Animáció és színátmenet

**Cél:** forgó érme, kép nélkül.

A HTML-be, a gomb és a link bekezdése után:

```html
<p class="coin" aria-hidden="true"></p>
```

Az `aria-hidden="true"` jelentése: ez csak díszítés, a képernyőolvasó ugorja át.

```css
@keyframes flip {
  from {
    transform: rotateY(0);
  }

  to {
    transform: rotateY(360deg);
  }
}

.coin {
  width: 60px;
  height: 60px;
  margin-top: 2rem;
  background: radial-gradient(circle, var(--gold) 55%, var(--accent) 56%);
  border-radius: 50%;
  animation: flip 2s linear infinite;
}
```

> **Új elem: `@keyframes`, `animation`**
>
> A `transition` két állapot között visz, és kell hozzá egy kiváltó ok. Az `animation` magától indul, és akárhány állomása lehet: `from`, `to`, vagy százalékok (`0%`, `50%`, `100%`).
>
> `animation: flip 2s linear infinite`: a neve, az ideje, a sebessége és hogy végtelen.

> **Új elem: színátmenet**
>
> - `linear-gradient(160deg, kék, lila)`: irány, majd a színek.
> - `radial-gradient(circle, sárga 55%, narancs 56%)`: középről kifelé. Az egymáshoz közeli két százalék éles határt ad: így lesz pereme az érmének.
>
> Háttérkép helyére írod (`background` vagy `background-image`).

A mozgás van, akit zavar, sőt rosszul is lehet tőle. Ők a rendszerükben kérhetik, hogy kevesebb legyen, te pedig figyelembe veheted:

```css
@media (prefers-reduced-motion: reduce) {
  .coin {
    animation: none;
  }
}
```

**Ellenőrizd:**

| Mit csinálsz? | Mi az elvárt eredmény? |
|---|---|
| Végigviszed az egeret a listán. | A sorok lágyan kicsúsznak, és vissza. |
| A **Tab**ot nyomod. | Amikor a gombra érsz, narancs körvonal jelzi. A linken a böngésző saját körvonala látszik. |
| A `:root`-ban átírod a `--gold` értékét. | A cím, a csillag, a gomb és az érme is más színű lesz. |

## 13.3. Hang, videó, beágyazás

```html
<video src="videos/tour.mp4" controls width="640" poster="images/cellar.jpg"></video>
<audio src="sounds/coin.mp3" controls></audio>
<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=19.03,47.49,19.07,47.51" width="600" height="400" title="Térkép: itt találsz minket"></iframe>
```

> **Új elem: média**
>
> - `src`: a videót, a hangot, a képet a sajátodra cseréld.
> - `controls`: megjelennek a lejátszó gombjai. `loop`: ismétli, `muted`: némán indul, `autoplay`: magától indul. Hanggal együtt a böngészők az utolsót letiltják, és igazuk van.
> - `poster`: a kép, amely lejátszás előtt látszik.
> - `<iframe>`: egy másik oldal a tiéden belül: térkép, YouTube-videó. A kódját a szolgáltató *Beágyazás* gombja adja meg. A `title` itt kötelezően illik: ebből tudja a képernyőolvasó, mi van benne.

## 13.4. Hogyan talál meg a kereső?

```html
<title>A hét rekordjai – Pixelpince retró játékterem</title>
<meta name="description" content="Kik vezetnek a héten az öt játékgépen? A Pixelpince rekordtáblája minden vasárnap frissül.">
<meta property="og:title" content="A hét rekordjai">
<meta property="og:image" content="https://pixelpince.example/images/cellar.jpg">
```

> **Új elem: `description` és Open Graph**
>
> - A `<title>` és a `description` az, amit a kereső a találati listán mutat. Mindkettő oldalanként más legyen.
> - Az `og:…` sorokat a közösségi oldalak és üzenetküldők olvassák: ebből lesz a megosztott link címe és képe.
>
> A **keresőoptimalizálás** (SEO, search engine optimization) nagy része azonban nem ez, hanem amit már tudsz: értelmes címsorok, szemantikus elemek, `alt` szövegek, gyors, telefonon is jó oldal.

## Mit látsz?

Mi történik, ha a gomb fölé viszed az egeret, és mi, ha elviszed onnan? Mi változna, ha a `transition` a `:hover` szabályban állna?

```css
.play {
  background-color: gold;
  transition: background-color 1s;
}

.play:hover {
  background-color: tomato;
  transform: scale(1.5);
}
```

## Gyakorló feladatok

### 13/1. Kávé készül ★★☆

Három töltésjelző egyetlen oldalon, kép és JavaScript nélkül.

![Forgó kör, alatta: Kávé készül, és egy félig telt barna sáv](img/t13-1.png)

1. **Forgó kör:** kerek doboz, vastag szürke szegéllyel, amelynek csak a teteje barna.
2. **Három pont:** egymás után halványodnak el. Ugyanaz az animáció, eltérő késleltetéssel (`animation-delay`).
3. **Sáv:** öt másodperc alatt telik meg, színátmenettel, és **úgy is marad** (`forwards`).
4. Aki a rendszerében kevesebb mozgást kért, annál a kör és a pontok állnak.

### 13/2. Képtár ★★☆

**Kapott fájlok:** [`files/13-2-gallery-zoom`](files/13-2-gallery-zoom): [`index.html`](files/13-2-gallery-zoom/index.html), [`images`](files/13-2-gallery-zoom/images) mappa

![Négy kép két oszlopban, a tó képe kinagyítva, alján beúszott felirattal](img/t13-2.png)

1. Az egér alatt a kép lassan megnő, de a kerete **nem**: ami kilóg, az nem látszik.
2. A felirat alulról úszik be, áttetsző sötét színátmenetből fehér betűkkel.
3. Billentyűzettel (**Tab**) ugyanez történik, és látszik, hol jár.
4. Telefonon nincs egér. Hogyan oldanád meg, hogy a felirat ott is olvasható legyen?

## Összefoglalás

- `transition`: két állapot között; `animation`: magától, több állomással.
- `prefers-reduced-motion`: aki kevesebb mozgást kér, kapjon kevesebbet.
- `<title>` és `description`: ezt mutatja a kereső.

## Merre tovább?

Megvan minden, amire a többi jegyzet épít:

| Ha ez érdekel | Jegyzet |
|---|---|
| nagyobb, sok képernyős alkalmazás a böngészőben | [Angular alapok TypeScripttel](https://github.com/JuhaszZoltan/AngularBasics2027) |
| a szerver, amely az adatokat adja | [ASP.NET Core Web API](https://github.com/JuhaszZoltan/AspNetCoreWebApi2026) |
| oldalak, amelyeket a szerver állít össze | [ASP.NET Core MVC](https://github.com/JuhaszZoltan/AspNetCoreMvc2026) |

És a legfontosabb: készíts valami sajátot. Egy klub, egy banda, a nagymama lekvárjai. Az első saját oldaladból többet tanulsz, mint bármelyik fejezetből.
