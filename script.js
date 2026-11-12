const card = document.querySelector("#creditCard");
const nameInput = document.querySelector("#cardName");
const numberInput = document.querySelector("#cardNumber");
const expiryInput = document.querySelector("#cardExpiry");
const cvvInput = document.querySelector("#cardCvv");
const form = document.querySelector("#paymentForm");
const message = document.querySelector("#formMessage");

const digitsOnly = value => value.replace(/\D/g, "");

nameInput.addEventListener("input", () => {
  const value = nameInput.value.trim().toUpperCase();
  document.querySelector("#previewName").textContent = value || "YOUR NAME";
  document.querySelector("#signatureName").textContent = value || "YOUR NAME";
});

numberInput.addEventListener("input", () => {
  const digits = digitsOnly(numberInput.value).slice(0, 19);
  numberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  const groups = digits.match(/.{1,4}/g) || [];
  document.querySelector("#previewNumber").textContent =
    groups.join(" ").padEnd(19, "•").replace(/(.{4})(?=.)/g, "$1 ");
  if (!digits) document.querySelector("#previewNumber").textContent = "••••  ••••  ••••  ••••";
});

expiryInput.addEventListener("input", () => {
  const digits = digitsOnly(expiryInput.value).slice(0, 4);
  expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  document.querySelector("#previewExpiry").textContent = expiryInput.value || "MM/YY";
});

cvvInput.addEventListener("input", () => {
  cvvInput.value = digitsOnly(cvvInput.value).slice(0, 4);
  document.querySelector("#previewCvv").textContent = cvvInput.value ? "•".repeat(cvvInput.value.length) : "•••";
  card.classList.toggle("flipped", document.activeElement === cvvInput && Boolean(cvvInput.value));
});
cvvInput.addEventListener("focus", () => card.classList.add("flipped"));
cvvInput.addEventListener("blur", () => card.classList.remove("flipped"));

form.addEventListener("submit", event => {
  event.preventDefault();
  const number = digitsOnly(numberInput.value);
  const expiry = expiryInput.value;
  if (!nameInput.value.trim() || number.length < 12 || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) || cvvInput.value.length < 3) {
    message.textContent = "Please enter valid demo card details.";
    return;
  }
  message.style.color = "#24845c";
  message.textContent = "Demo details validated — no payment was processed.";
});

let toastTimer;
function notify(text) {
  const toast = document.querySelector("#toast");
  toast.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.textContent = "", 1800);
}
document.querySelectorAll(".social-actions button").forEach(button => {
  button.addEventListener("click", async () => {
    button.classList.toggle("active");
    if (button.id === "shareButton" && navigator.share) {
      try { await navigator.share({title:"Animated Credit Card",text:"Interactive credit card UI built with HTML, CSS and JavaScript."}); } catch (_) {}
      return;
    }
    notify(button.id === "likeButton" ? "Thanks for the love!" :
      button.id === "saveButton" ? "Saved this animation." : "Share this credit card demo.");
  });
});
