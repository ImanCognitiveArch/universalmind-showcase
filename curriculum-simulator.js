"use strict";

function opinion(r, s) {
  const total = r + s + 2;
  const [b, d, u] = [r / total, s / total, 2 / total];
  let stance = "PROVISIONAL";
  if (20 * r > 13 * total && 8 < total) stance = "CONSOLIDATED";
  if (10 * r > 3 * total && 10 * s > 3 * total) stance = "CONTESTED_SUSPENSION";
  if (40 > 11 * total) stance = "EPISTEMIC_HUMILITY";
  return { b, d, u, stance };
}

const form = document.querySelector("#evidence");
function render() {
  const values = ["support", "oppose"].map(id => document.getElementById(id));
  const output = document.querySelector("#opinion");
  if (values.some(input => !input.value || !input.validity.valid)) {
    output.textContent = "Enter whole numbers from 0 to 1000.";
    return;
  }
  const { b, d, u, stance } = opinion(...values.map(input => input.valueAsNumber));
  output.textContent = `b = ${b.toFixed(3)} · d = ${d.toFixed(3)} · u = ${u.toFixed(3)} · ${stance}`;
}
form.addEventListener("input", render);
render();
