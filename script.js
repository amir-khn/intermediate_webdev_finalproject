document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("interest-form");
  const principalInput = document.getElementById("principal");
  const rateInput = document.getElementById("rate");
  const timeInput = document.getElementById("time");
  const interestOutput = document.getElementById("interest-output");
  const totalOutput = document.getElementById("total-output");

  if (!form || !principalInput || !rateInput || !timeInput || !interestOutput || !totalOutput) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const principal = parseFloat(principalInput.value);
    const rate = parseFloat(rateInput.value);
    const time = parseFloat(timeInput.value);

    if (Number.isNaN(principal) || Number.isNaN(rate) || Number.isNaN(time) || principal < 0 || rate < 0 || time < 0) {
      interestOutput.textContent = "$0.00";
      totalOutput.textContent = "$0.00";
      return;
    }

    const interest = (principal * rate * time) / 100;
    const total = principal + interest;

    interestOutput.textContent = `$${interest.toFixed(2)}`;
    totalOutput.textContent = `$${total.toFixed(2)}`;
  });
});
