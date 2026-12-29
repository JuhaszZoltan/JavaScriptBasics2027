// A 11. fejezet végállapota: rekordtábla szerverről. Csak ez a fájl beszél a szerverrel

const baseUrl = "http://localhost:3000/api/records";

// Minden kérés ezen megy át: itt van egy helyen a hibák kezelése
async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    // A szerver üzenete, ha küldött ilyet
    const problem = await response.json().catch(() => null);
    throw new Error(problem?.message ?? `Hibás válasz: ${response.status}`);
  }
  // A 204-es válasznak nincs törzse
  return response.status === 204 ? null : response.json();
}

export function getRecords() {
  return request(baseUrl);
}

export function addRecord(record) {
  return request(baseUrl, {
    method: "POST",
    // Nélküle a szerver nem tudná, hogy JSON-t kap
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });
}

export function deleteRecord(id) {
  return request(`${baseUrl}/${id}`, { method: "DELETE" });
}
