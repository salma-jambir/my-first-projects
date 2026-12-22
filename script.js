const display = document.getElementById("display");
const historyEl = document.getElementById("history");
const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
let current = "0", previous = null, operator = null, fresh = false;

function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  return b === 0 ? NaN : a / b;
}
const format = n => Number.isFinite(n) ? String(parseFloat(n.toPrecision(12))) : "Cannot divide by 0";

function press(k) {
  if (current.startsWith("Cannot") && k !== "C") press("C");
  if (/^[0-9.]$/.test(k)) {
    if (fresh) { current = "0"; fresh = false; if (!operator) historyEl.textContent = ""; }
    if (k === "." && current.includes(".")) return;
    if (current.length >= 15) return;
    current = current === "0" && k !== "." ? k : current + k;
  } else if (k in symbols) {
    if (operator && !fresh) current = format(calculate(previous, Number(current), operator));
    if (current.startsWith("Cannot")) { operator = null; historyEl.textContent = ""; }
    else {
      previous = Number(current); operator = k; fresh = true;
      historyEl.textContent = current + " " + symbols[k];
    }
  } else if (k === "=" && operator) {
    historyEl.textContent = previous + " " + symbols[operator] + " " + Number(current) + " =";
    current = format(calculate(previous, Number(current), operator));
    operator = null; fresh = true;
  } else if (k === "%") {
    current = format(Number(current) / 100);
  } else if (k === "DEL" && !fresh) {
    current = current.slice(0, -1) || "0";
  } else if (k === "C") {
    current = "0"; previous = operator = null; fresh = false; historyEl.textContent = "";
  }
  display.textContent = current;
}

document.querySelector(".keys").addEventListener("click", e => {
  const button = e.target.closest("button");
  if (button) press(button.dataset.k);
});
document.addEventListener("keydown", e => {
  const map = { Enter: "=", Backspace: "DEL", Escape: "C" };
  const k = map[e.key] || e.key;
  if (/^([0-9.+\-*\/%=]|DEL|C)$/.test(k)) { e.preventDefault(); press(k); }
});
