# JavaScript a böngészőben

Magyar nyelvű jegyzet és feladatgyűjtemény a böngészőben futó JavaScriptről: a nyelv alapjai, a DOM, űrlapok, modulok, `fetch`, REST API, a végén mai CSS.

Az [alapjegyzet](https://github.com/JuhaszZoltan/WebBasics2027) folytatása, és azt tanítja meg, amit az [Angular](https://github.com/JuhaszZoltan/AngularBasics2027)-, az [ASP.NET Core Web API](https://github.com/JuhaszZoltan/AspNetCoreWebApi2026)- és az [ASP.NET Core MVC](https://github.com/JuhaszZoltan/AspNetCoreMvc2026)-jegyzet ismertnek vesz. Végig a **Pixelpince** nevű játékterem rekordtáblája épül, a fejezetek végén pedig önálló kis feladatok vannak.

![A rekordtábla](img/ch05.png)

**Verzió:** 0.13.0 (lásd [CHANGELOG.md](CHANGELOG.md)) · **Licenc:** [CC BY-NC-SA 4.0](LICENSE)

Legfrissebb verzió: https://github.com/JuhaszZoltan/JavaScriptBasics2027/releases/latest

A kiadás oldaláról letölthető:

- a teljes jegyzet PDF-ben (`JavaScriptBasicsNotes…`),
- a kommentelt mintakód (`JavaScriptBasicsSamples…`): a jegyzet a fájlok nevével és sorszámaival hivatkozik rá,
- a feladatokhoz kapott fájlok (`JavaScriptBasicsFiles…`).

## Fejezetek

| # | Fejezet | Miről szól? | Állapot |
|---|---|---|---|
| 1 | [Értékek, műveletek, feltételek](01-values-and-conditions.md) | típusok, műveletek, elágazás | lektorálásra vár |
| 2 | [Ciklusok és függvények](02-loops-and-functions.md) | `for`, `while`, függvény, nyílfüggvény | lektorálásra vár |
| 3 | [Tömbök és objektumok](03-arrays-and-objects.md) | `map`, `filter`, `reduce`, rendezés | lektorálásra vár |
| 4 | [Másolatok, `Map`, `Set`, JSON](04-copies-map-set-json.md) | szétbontás, `...`, `Map`, `Set`, JSON | lektorálásra vár |
| 5 | [Az oldal kirajzolása adatokból](05-drawing-from-data.md) | elemek keresése és létrehozása | lektorálásra vár |
| 6 | [Események, mentés, időzítő](06-events-and-storage.md) | események, `localStorage`, időzítő | lektorálásra vár |
| 7 | [Űrlapok](07-forms.md) | mezők, ellenőrzés, `FormData` | lektorálásra vár |
| 8 | [Modulok és osztályok](08-modules-and-classes.md) | `import`, `export`, `class` | lektorálásra vár |
| 9 | [Hibakezelés és hibakereső](09-errors-and-debugger.md) | kivétel, hibaüzenetek, töréspont | lektorálásra vár |
| 10 | [Aszinkron kód és `fetch`](10-async-and-fetch.md) | `async`, `await`, `fetch` | lektorálásra vár |
| 11 | [Adatok a szerveren: REST API](11-rest-api.md) | REST, státuszkódok, CORS | lektorálásra vár |
| 12 | [CSS-változók, szelektorok, álelemek](12-css-variables-and-selectors.md) | változók, `nth-child`, `::before` | lektorálásra vár |
| 13 | [Mozgás, média, keresőbarát oldal](13-motion-and-media.md) | átmenet, animáció, videó, SEO | lektorálásra vár |
| A | [Követelmények és fejezetek](appendix-a-requirements.md) | PTT és a következő jegyzetek igényei | lektorálásra vár |
| B | [Fogalomtár](appendix-b-glossary.md) | magyar és angol szakkifejezések | lektorálásra vár |
| C | [Válaszok](appendix-c-answers.md) | a fejezetek kérdéseinek válaszai | lektorálásra vár |

A jegyzet a Bootstrap **5.3.9**-es változatával készült, a gyakorló szerverhez [Node.js](https://nodejs.org/en) kell. A programok böngészőben kipróbálva, a HTML és a CSS átment a W3C ellenőrzőjén.

Az önálló feladatokhoz nincs közzétett megoldás: a képernyőképből, a követelményekből és a fejezet anyagából ellenőrizhetők.

## Mappák

| Hely | Mi van benne? |
|---|---|
| `01-….md` – `13-….md`, `appendix-….md` | a fejezetek és a függelékek |
| `samples` | kommentelt mintakód fejezetenként, és a 11. fejezet gyakorló szervere (`samples/server`) |
| `files` | amit a feladatokhoz kapsz: kész HTML és CSS, adatok, képek, hibás program |
| `img` | képernyőképek és ábrák |
| `tools` | a PDF elkészítése |

## A PDF elkészítése

Kell hozzá: Python 3, [pandoc](https://pandoc.org/), Node.js és [Playwright](https://playwright.dev/) (Chromiummal), valamint az [Inter](https://rsms.me/inter/) és a [JetBrains Mono](https://www.jetbrains.com/lp/mono/) betűtípus.

```sh
sh tools/build.sh
```

Az eredmény a `javascript-basics.pdf`: minden fejezet egy fájlban, borítóval.

## Verziószámozás

- **1.0:** minden fejezet kész és lektorált.
- **0.N:** N a legutolsó kész fejezet sorszáma.
- **0.N.x:** javítás a meglévő fejezetekben.

A jegyzet a mintakódra sorszámmal hivatkozik, ezért a kettő mindig ugyanabból a kiadásból való legyen.

## Közreműködők

Összeállította: [Juhász Zoltán](https://www.linkedin.com/in/juhaszzoltan/). Az illusztrációk a jegyzethez készültek, ugyanazzal a licenccel felhasználhatók.

## Licenc

[Creative Commons Nevezd meg! – Ne add el! – Így add tovább! 4.0 Nemzetközi](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.hu) (CC BY-NC-SA 4.0). A teljes szöveg a [LICENSE](LICENSE) fájlban van.
