// Shop contact details used by the quote form (from the Shyn Printz business card).
// WhatsApp number: country code + number, digits only. To change it, also update the
// wa.me links in index.html.
const WHATSAPP_NUMBER = "919894044476";
const QUOTE_EMAIL = "shynprintz@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  btn.setAttribute("aria-expanded", "false");
}));

const form = document.getElementById("quote");

// Builds the message from whatever the visitor typed in the quote form.
function quoteText() {
  const f = new FormData(form);
  const v = k => String(f.get(k) || "").trim();
  return `Hi Shyn Printz, I'm ${v("name")}. I need: ${v("item")}` +
    (v("qty") ? `, quantity ${v("qty")}` : "") +
    (v("details") ? `. Details: ${v("details")}` : "");
}

// "Send on WhatsApp": opens a chat with the shop, message filled in.
form.addEventListener("submit", e => {
  e.preventDefault();
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(quoteText()), "_blank", "noopener");
});

// "Send by email": opens the visitor's mail app with the same message.
document.getElementById("quote-email").addEventListener("click", () => {
  if (!form.reportValidity()) return;
  const item = String(new FormData(form).get("item") || "").trim();
  window.location.href = "mailto:" + QUOTE_EMAIL +
    "?subject=" + encodeURIComponent("Quote request: " + item) +
    "&body=" + encodeURIComponent(quoteText());
});
