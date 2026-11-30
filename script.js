(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");
  var emailButton = document.getElementById("email-instead");
  var whatsapp = "923498901846";
  var email = "groupamirconstruction@gmail.com";

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  });

  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    }
  });

  function readEnquiry() {
    var data = new FormData(form);
    return {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      service: String(data.get("service") || "").trim(),
      message: String(data.get("message") || "").trim()
    };
  }

  function enquiryText(fields) {
    return [
      "Assalam o Alaikum, Amir Construction Group.",
      "Name: " + fields.name,
      "Phone: " + fields.phone,
      "Service: " + fields.service,
      "Details: " + fields.message
    ].join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var text = enquiryText(readEnquiry());
    var url = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text);
    status.textContent = "Opening WhatsApp…";
    window.open(url, "_blank", "noopener");
  });

  emailButton.addEventListener("click", function () {
    if (!form.reportValidity()) return;
    var text = enquiryText(readEnquiry());
    var url = "mailto:" + email + "?subject=" + encodeURIComponent("Job enquiry — Amir Construction Group") + "&body=" + encodeURIComponent(text);
    status.textContent = "Opening your email app…";
    window.location.href = url;
  });
})();
