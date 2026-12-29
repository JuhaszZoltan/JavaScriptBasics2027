// A 7. fejezet végállapota: nevezési lap

const form = document.querySelector("#entry-form");
const result = document.querySelector("#result");

// A formra kötjük, nem a gombra: Enterrel is elküldhető
form.addEventListener("submit", (event) => {
  // Az oldal nem töltődik újra
  event.preventDefault();
  result.hidden = true;

  // Innentől látszanak a piros és zöld jelzések
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    // A kurzor az első hibás mezőbe kerül
    form.querySelector(":invalid").focus();
    return;
  }

  const data = new FormData(form);
  // A FormData minden értéke szöveg, a számot át kell alakítani
  const entry = {
    name: data.get("name").trim(),
    email: data.get("email"),
    age: Number(data.get("age")),
    machine: data.get("machine"),
    category: data.get("category"),
    // A be nem jelölt négyzet nincs benne az adatokban
    rules: data.has("rules"),
  };
  console.log(entry);

  result.textContent = `Köszönjük, ${entry.name}! Szombaton 18 órakor várunk.`;
  result.hidden = false;
  form.reset();
  form.classList.remove("was-validated");
});
