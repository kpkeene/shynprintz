// Set the shop's WhatsApp number here before going live: country code + number, digits only.
// Example format: "919876543210". Leave empty and the button will scroll to the contact section instead.
const WHATSAPP_NUMBER = "";

document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

if (WHATSAPP_NUMBER) {
  document.getElementById("wa-float").href = "https://wa.me/" + WHATSAPP_NUMBER;
  document.getElementById("wa-float").target = "_blank";
}

document.getElementById("quote").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hi Shyn Printz, I'm ${f.get("name")}. I need: ${f.get("item")}` +
    (f.get("qty") ? `, quantity ${f.get("qty")}` : "") +
    (f.get("details") ? `. Details: ${f.get("details")}` : "");
  if (!WHATSAPP_NUMBER) {
    alert("WhatsApp number not set yet. Please call or visit us using the details on this page.");
    return;
  }
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
});
