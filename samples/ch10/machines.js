// A 10. fejezet végállapota: lista JSON-fájlból

const statusText = document.querySelector("#status");
const machineList = document.querySelector("#machines");

async function loadMachines() {
  try {
    // A fetch a 404-re nem dob kivételt, ezért magunk nézzük meg
    const response = await fetch("machines.json");
    if (!response.ok) {
      throw new Error(`Hibás válasz: ${response.status}`);
    }

    // A válasz szövegéből tömb lesz
    const machines = await response.json();
    for (const machine of machines) {
      const item = document.createElement("li");
      item.className = "list-group-item";
      item.textContent = `${machine.name} (${machine.year})`;
      machineList.append(item);
    }
    statusText.textContent = `${machines.length} gépünk van.`;
  // Nincs szerver, hiányzó fájl, hibás JSON: mind ide jut
  } catch (error) {
    statusText.textContent = "A gépek listája most nem érhető el.";
    console.error(error);
  }
}

loadMachines();
