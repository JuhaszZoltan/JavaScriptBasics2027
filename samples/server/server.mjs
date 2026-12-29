// A 11. fejezet gyakorló szervere. Csak Node.js kell hozzá, telepíteni nem kell semmit.
// Indítás: node server.mjs          Lassítva: node server.mjs --slow
// Az adatok a memóriában vannak: leállításkor minden visszaáll az eredetire.
import { createServer } from "node:http";

const port = 3000;
const slow = process.argv.includes("--slow");

let nextId = 5;
let records = [
  { id: 1, name: "Zsófi", machine: "Labi 8", score: 31400 },
  { id: 2, name: "Bence", machine: "Űrkapitány", score: 29850 },
  { id: 3, name: "Áron", machine: "Neon Rali", score: 27200 },
  { id: 4, name: "Lili", machine: "Labi 8", score: 24900 },
];

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(body === undefined ? undefined : JSON.stringify(body));
}

async function readJson(request) {
  let text = "";
  for await (const chunk of request.setEncoding("utf8")) {
    text += chunk;
  }
  return JSON.parse(text);
}

function findError(data) {
  if (typeof data?.name !== "string" || data.name.trim() === "") {
    return "A név megadása kötelező.";
  }
  if (typeof data.machine !== "string" || data.machine.trim() === "") {
    return "A gép megadása kötelező.";
  }
  if (!Number.isInteger(data.score) || data.score <= 0) {
    return "A pontszám pozitív egész szám legyen.";
  }
  return null;
}

createServer(async (request, response) => {
  // CORS: más eredetről, például a Live Server oldaláról is hívható
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (request.method === "OPTIONS") {
    return send(response, 204);
  }
  if (slow) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }

  const url = new URL(request.url, `http://localhost:${port}`);
  const [, id] = url.pathname.match(/^\/api\/records(?:\/(\d+))?$/) ?? [null, null];
  console.log(request.method, url.pathname + url.search);

  if (id === null) {
    return send(response, 404, { message: "Nincs ilyen cím." });
  }

  const record = records.find((item) => item.id === Number(id));
  if (id !== undefined && !record) {
    return send(response, 404, { message: "Nincs ilyen rekord." });
  }

  if (request.method === "GET") {
    const machine = url.searchParams.get("machine");
    return send(response, 200, record ?? records.filter((item) => !machine || item.machine === machine));
  }

  if (request.method === "DELETE" && record) {
    records = records.filter((item) => item !== record);
    return send(response, 204);
  }

  if ((request.method === "POST" && !record) || (request.method === "PUT" && record)) {
    let data;
    try {
      data = await readJson(request);
    } catch {
      return send(response, 400, { message: "A kérés törzse nem érvényes JSON." });
    }
    const error = findError(data);
    if (error) {
      return send(response, 400, { message: error });
    }
    const values = { name: data.name.trim(), machine: data.machine.trim(), score: data.score };
    if (record) {
      Object.assign(record, values);
      return send(response, 200, record);
    }
    const created = { id: nextId++, ...values };
    records.push(created);
    return send(response, 201, created);
  }

  send(response, 405, { message: "Ez a művelet itt nem használható." });
}).listen(port, () => console.log(`A szerver fut: http://localhost:${port}/api/records`));
