// Elmosa – navigation and contact form
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Contact form
  var form = document.getElementById("contact-form");
  if (!form) return;
  var consent = form.querySelector('input[name="consent"]');
  var button = form.querySelector('button[type="submit"]');
  var status = form.querySelector(".form-status");

  function syncButton() { button.disabled = !consent.checked; }
  consent.addEventListener("change", syncButton);
  syncButton();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value; });
    if (data.botcheck) return; // honeypot filled: silently ignore

    var label = button.textContent;
    button.disabled = true;
    button.textContent = form.dataset.sending;
    status.className = "form-status";
    status.textContent = "";

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          if (!res.ok || json.success === false) throw new Error(json.message || res.status);
        });
      })
      .then(function () {
        form.reset();
        status.className = "form-status ok";
        status.textContent = form.dataset.success;
      })
      .catch(function () {
        status.className = "form-status err";
        status.textContent = form.dataset.error;
      })
      .finally(function () {
        button.textContent = label;
        syncButton();
      });
  });
})();

// Show e-mail addresses as readable text without putting them in the HTML (anti-spam)
document.querySelectorAll(".email[data-u][data-d]").forEach(function (el) {
  el.textContent = el.dataset.u + "\u0040" + el.dataset.d;
});
