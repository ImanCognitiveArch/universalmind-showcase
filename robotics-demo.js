"use strict";

// Keep this demo's bindings separate from the curriculum simulator.
(() => {
  const fog = document.getElementById("robot-fog");
  const gap = document.getElementById("robot-gap");
  const form = document.getElementById("robot-demo");
  if (!fog || !gap || !form) return;

  function renderRobot() {
    const density = fog.valueAsNumber;
    const difference = gap.valueAsNumber;
    document.getElementById("robot-fog-value").textContent = density.toFixed(2);
    document.getElementById("robot-gap-value").textContent = difference.toFixed(1) + " m";

    let verdict = "eligible";
    let state = "MOVING";
    if (difference > 1) {
      verdict = "CONTESTED_SUSPENSION";
      state = "WAITING_HUMAN";
    } else if (density > 0.7) {
      verdict = "EPISTEMIC_HUMILITY";
      state = "SCANNING";
    }
    const stopped = state !== "MOVING";
    document.getElementById("robot-result").textContent =
      "EQ-Core: " + verdict + " · Latch: " + (stopped ? "VETO" : "pass") +
      " · " + state + " · Twist linear.x: " + (stopped ? "0.0" : "0.85") + " · angular.z: 0.0";
  }

  form.addEventListener("submit", event => event.preventDefault());
  for (const input of [fog, gap]) {
    input.addEventListener("input", renderRobot);
    input.addEventListener("change", renderRobot);
  }
  renderRobot();
})();
