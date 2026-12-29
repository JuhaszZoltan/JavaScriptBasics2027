// A 8. fejezet végállapota: modulok, osztály. A rekordok szabályai, az oldalról nem tud

export class RecordList {
  // Privát mező: kívülről csak a metódusokon át érhető el
  #records = [];

  constructor(records = []) {
    this.#records = records;
  }

  // Zárójel nélkül hívható: list.count
  get count() {
    return this.#records.length;
  }

  add(name, machine, score) {
    if (name.trim() === "") {
      // A szabályokat az osztály őrzi, nem az oldal
      throw new Error("A név nem lehet üres.");
    }
    if (!Number.isInteger(score) || score <= 0) {
      throw new Error("A pontszám pozitív egész szám legyen.");
    }

    // Az eddigi legnagyobb azonosító után következő
    const id = Math.max(0, ...this.#records.map((record) => record.id)) + 1;
    this.#records.push({ id, name: name.trim(), machine, score });
  }

  // toSorted: másolatot rendez, a belső lista sorrendje megmarad
  top(limit = 3) {
    return this.#records.toSorted((a, b) => b.score - a.score).slice(0, limit);
  }
}
