/* OLNGO static site — the small amount of behaviour the pages need.
 *
 * Three things only: the mobile nav panel, the campaign status filter, and the
 * three enquiry forms (contact, partner, sponsor) posting to /api/enquiry.
 * Everything else on the site is plain HTML and CSS.
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- nav --- */
  var navButton = document.querySelector('button[aria-controls="mobile-nav"]');
  var navPanel = document.getElementById("mobile-nav");

  function setNav(open) {
    if (!navPanel || !navButton) return;
    navPanel.style.display = open ? "" : "none";
    navButton.setAttribute("aria-expanded", open ? "true" : "false");
    var label = navButton.firstChild;
    if (label && label.nodeType === 3) label.nodeValue = open ? "Close" : "Menu";
    var icon = navButton.querySelector("span");
    if (icon) icon.textContent = open ? "✕" : "☰";
  }

  if (navButton && navPanel) {
    navButton.addEventListener("click", function () {
      setNav(navPanel.style.display === "none");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* ------------------------------------------------------ campaign filter --- */
  var status = new URLSearchParams(window.location.search).get("status");
  var filterNav = document.querySelector('nav[aria-label="Filter campaigns"]');
  if (filterNav && (status === "completed" || status === "ongoing")) {
    var ACTIVE =
      "rounded-full border px-4 py-2 text-sm font-semibold transition border-brand-700 bg-brand-700 text-white active";
    var IDLE =
      "rounded-full border px-4 py-2 text-sm font-semibold transition border-ink-900/20 bg-white text-ink-800 hover:border-ink-900/40 hover:bg-sand-50";
    Array.prototype.forEach.call(filterNav.querySelectorAll("a"), function (a) {
      var url = new URL(a.getAttribute("href"), window.location.href);
      var mine = url.searchParams.get("status");
      var isActive = mine === status;
      a.className = isActive ? ACTIVE : IDLE;
      if (isActive) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    Array.prototype.forEach.call(document.querySelectorAll("article[data-status]"), function (card) {
      card.style.display = card.getAttribute("data-status") === status ? "" : "none";
    });
  }

  /* ------------------------------------------------------- copy address --- */
  Array.prototype.forEach.call(document.querySelectorAll("code"), function (code) {
    var holder = code.parentElement;
    var button = holder && holder.querySelector('button[type="button"]');
    if (!button) return;
    button.addEventListener("click", function () {
      var address = code.textContent.trim();
      function selected() {
        var range = document.createRange();
        range.selectNodeContents(code);
        var selection = window.getSelection();
        if (!selection) return;
        selection.removeAllRanges();
        selection.addRange(range);
      }
      function done(copied) {
        if (!copied) {
          selected();
          return;
        }
        button.textContent = "Address copied";
        window.setTimeout(function () {
          button.textContent = "Copy address";
        }, 2500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(function () {
          done(true);
        }, function () {
          done(false);
        });
      } else {
        done(false);
      }
    });
  });

  /* ------------------------------------------------------------- forms --- */
  var STORED = ["name", "email", "phone", "country", "organisation", "topic", "message"];
  var MESSAGE_LIMIT = 5000;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function labelOf(field) {
    var label = field.id
      ? document.querySelector('label[for="' + field.id + '"]')
      : null;
    if (!label) return field.name;
    return label.textContent.replace(/\*+$/, "").trim();
  }

  function payloadOf(form, formName) {
    var payload = { form: formName, source_path: "/" + formName };
    var extras = [];
    var fields = form.querySelectorAll("input[name], select[name], textarea[name]");
    Array.prototype.forEach.call(fields, function (field) {
      var value = (field.value || "").trim();
      if (field.name === "website") {
        payload.website = value;
        return;
      }
      if (!value) return;
      if (STORED.indexOf(field.name) !== -1) payload[field.name] = value;
      else extras.push(labelOf(field).replace(/\s*\?$/, "") + ": " + value);
    });
    if (extras.length) {
      payload.topic = [payload.topic].concat(extras).filter(Boolean).join(" · ");
    }
    return payload;
  }

  function fieldError(form, name, message) {
    var field = form.querySelector('[name="' + name + '"]');
    if (!field) return;
    var box = field.parentElement;
    if (!box) return;
    var old = box.querySelector("[data-error]");
    if (old) old.remove();
    field.setAttribute("aria-invalid", "true");
    var p = document.createElement("p");
    p.setAttribute("data-error", "");
    p.className = "mt-1.5 text-xs font-semibold text-clay-600";
    p.textContent = message;
    box.appendChild(p);
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll("[data-error]"), function (n) {
      n.remove();
    });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid="true"]'), function (n) {
      n.removeAttribute("aria-invalid");
    });
    var old = form.querySelector("[data-alert]");
    if (old) old.remove();
  }

  function alertBox(form, text) {
    var old = form.querySelector("[data-alert]");
    if (old) old.remove();
    var p = document.createElement("p");
    p.setAttribute("data-alert", "");
    p.setAttribute("role", "alert");
    p.className =
      "mb-3 rounded-lg border border-clay-600/40 bg-clay-100/70 px-4 py-3 text-sm leading-relaxed text-ink-800";
    p.innerHTML = text;
    var submit = form.querySelector('button[type="submit"]');
    if (submit && submit.parentElement) submit.parentElement.insertBefore(p, submit);
    else form.appendChild(p);
  }

  function sentCard(form) {
    var card = form.parentElement;
    if (!card) return;
    var heading = card.querySelector("h2");
    var title = heading ? heading.textContent : "Thank you";
    card.innerHTML =
      '<h2 class="text-2xl font-semibold tracking-tight">' +
      title +
      '</h2><p role="status" class="mt-4 rounded-lg border border-brand-700/25 bg-brand-50 px-4 py-3.5 text-sm leading-relaxed text-ink-800">' +
      "Thank you — your message has reached OLNGO's office team. They answer by email at " +
      '<a href="mailto:olngogm@gmail.com" class="font-semibold underline decoration-2 underline-offset-2">olngogm@gmail.com</a>.</p>';
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-enquiry]"), function (form) {
    var formName = form.getAttribute("data-enquiry");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(form);

      var data = payloadOf(form, formName);
      var problems = 0;
      if (!data.name) {
        fieldError(form, "name", "Please give your name.");
        problems++;
      }
      if (!data.email) {
        fieldError(form, "email", "Please give an email address so OLNGO can reply.");
        problems++;
      } else if (!EMAIL_RE.test(data.email)) {
        fieldError(form, "email", "That email address does not look right.");
        problems++;
      }
      if (!data.message) {
        fieldError(form, "message", "Please write your message.");
        problems++;
      } else if (data.message.length > MESSAGE_LIMIT) {
        fieldError(form, "message", "Please keep your message under " + MESSAGE_LIMIT + " characters.");
        problems++;
      }
      if (problems) {
        alertBox(form, "Please check the highlighted fields and send again.");
        return;
      }

      var submit = form.querySelector('button[type="submit"]');
      var submitText = submit ? submit.textContent : "";
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending…";
      }

      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (result) {
          if (result && result.ok) {
            sentCard(form);
            return;
          }
          var errors = (result && result.errors) || {};
          var names = Object.keys(errors);
          names.forEach(function (name) {
            fieldError(form, name, errors[name]);
          });
          alertBox(
            form,
            names.length
              ? "Please check the highlighted fields and send again."
              : 'Your message could not be sent just now. Please try again, or email <a href="mailto:olngogm@gmail.com" class="font-semibold underline decoration-2 underline-offset-2">olngogm@gmail.com</a>.'
          );
          if (submit) {
            submit.disabled = false;
            submit.textContent = submitText;
          }
        })
        .catch(function () {
          alertBox(
            form,
            'Your message could not be sent just now. Please try again, or email <a href="mailto:olngogm@gmail.com" class="font-semibold underline decoration-2 underline-offset-2">olngogm@gmail.com</a>.'
          );
          if (submit) {
            submit.disabled = false;
            submit.textContent = submitText;
          }
        });
    });
  });

  /* ------------------------------------------- sponsor level -> form --- */
  var levelSelect = document.querySelector('select[name="level"]');
  if (levelSelect) {
    Array.prototype.forEach.call(
      document.querySelectorAll('a[href="#sponsorship-enquiry"]'),
      function (link) {
        link.addEventListener("click", function () {
          var card = link.closest("div");
          var name = card && card.querySelector("p");
          if (!name) return;
          var wanted = name.textContent.trim().toLowerCase();
          Array.prototype.forEach.call(levelSelect.options, function (option) {
            if (option.value.toLowerCase().indexOf(wanted + " —") === 0) {
              levelSelect.value = option.value;
            }
          });
        });
      }
    );
  }
})();
