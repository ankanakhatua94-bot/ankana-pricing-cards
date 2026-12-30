const billingSwitch = document.getElementById("billing-switch");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const amounts = document.querySelectorAll(".amount");
const billingNotes = document.querySelectorAll(".billing-note");

function updatePricing() {
  const isYearly = billingSwitch.checked;

  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);

  amounts.forEach((el) => {
    el.style.opacity = "0";
    setTimeout(() => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
      el.style.opacity = "1";
    }, 120);
  });

  billingNotes.forEach((el) => {
    el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
  });
}

billingSwitch.addEventListener("change", updatePricing);
