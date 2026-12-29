// A 8. fejezet végállapota: modulok, osztály. Betöltés a localStorage-ból

const key = "podium";

// Ha nincs mentés, a JSON.parse(null) eredménye null, ezért üres lista lesz
export function load() {
  return JSON.parse(localStorage.getItem(key)) ?? [];
}
