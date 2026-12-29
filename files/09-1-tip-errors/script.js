const amountInput = document.querySelector("#amount");
const peopleInput = document.querySelector("#people");
const button = document.querySelector("#calc");
const result = document.querySelector("#result");

const tip = 0;

button.addEventListener("click", () => {
  const amount = amountInput.value;
  const people = peopleInput.value;

  tip = amount * 0.1;
  const total = amount + tip;
  const share = Math.round(total / people);

  result.textContent = `Fejenként ${share.toLocaleString("hu-HU")} Ft`;
});
