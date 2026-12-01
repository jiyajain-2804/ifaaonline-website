// Mobile menu toggle
const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".nav ul");
if (btn && menu) {
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

// Enquiry form: validate, then open WhatsApp with the message pre-filled.
// (GitHub Pages is static, so there is no server to store form data.)
const form = document.querySelector("#enquiry-form");
if (form) {
  const WHATSAPP = "919755587887"; // number published on ifaaonline.com
  const msg = document.querySelector(".form-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const text = form.message.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !text) {
      msg.className = "form-msg err";
      msg.textContent = "Please fill in your name, a valid email and a message.";
      return;
    }
    const body = `Hello IFAAOnline, I am ${name} (${email}). I am interested in: ${form.interest.value}.\n${text}`;
    msg.className = "form-msg ok";
    msg.textContent = "Opening WhatsApp so you can send your enquiry...";
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    form.reset();
  });
}
