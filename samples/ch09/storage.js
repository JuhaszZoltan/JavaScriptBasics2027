// A 9. fejezet végállapota: hibakezeléssel. Betöltés a localStorage-ból

const key = "podium";

// Ha nincs vagy sérült a mentés, üres listával indul az oldal
export function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch (error) {
    console.warn("Sérült mentés, üres listával indulunk.", error);
    return [];
  }
}
