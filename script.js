/* =====================================================================
   WEDDING WEBSITE SCRIPT  -  Matthew & Eylül
   =====================================================================
   Plain JavaScript, no libraries, no build step.

   WHAT THIS FILE DOES
   1. Settings you may want to change (CONFIG, just below)
   2. Mobile menu open/close
   3. Highlights the menu link for the section you are reading
   4. Fade-in effect as sections scroll into view
   5. Shows a friendly fallback if a photo is missing
   6. RSVP form: validation, showing/hiding fields, and sending

   PRIVACY: this script never stores guest details anywhere (no cookies,
   localStorage, sessionStorage or console logs). The form data is sent
   straight to your form provider (Formspree) and nowhere else.
   ===================================================================== */

(function () {
  "use strict";

  /* ===================================================================
     1. SETTINGS
     =================================================================== */
  var CONFIG = {
    // Shown to guests if something goes wrong. EDIT: use your real email.
    contactEmail: "[CONTACT EMAIL]",

    // OPTIONAL invitation code. Leave as "" to switch the check off.
    // SECURITY WARNING: anything in this file can be read by anyone who
    // views the page source. This is a courtesy check to catch typos and
    // casual visitors, NOT real access control. See README.
    invitationCode: "",

    // true = guests must type the code above. false = it is optional.
    invitationCodeRequired: false,

    // The form is considered "not set up yet" while its action still
    // contains this text. Replace YOUR_FORM_ID in index.html (see README).
    placeholderFormId: "YOUR_FORM_ID",

    // How long to wait for the form service before giving up (milliseconds)
    sendTimeoutMs: 20000
  };

  /* Small helper: find one element by id */
  function byId(id) { return document.getElementById(id); }

  /* ===================================================================
     2. MOBILE MENU
     =================================================================== */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = byId("site-nav");

  if (navToggle && siteNav) {
    var navLabel = navToggle.querySelector(".nav-toggle__label");
    var desktopQuery = window.matchMedia("(min-width: 900px)");

    var setMenu = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      siteNav.classList.toggle("is-open", open);
      if (navLabel) { navLabel.textContent = open ? "Close" : "Menu"; }
    };

    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a link
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) { setMenu(false); }
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        navToggle.focus();
      }
    });

    // Click or tap outside the menu closes it
    document.addEventListener("click", function (event) {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      if (open && !event.target.closest(".header-inner")) { setMenu(false); }
    });

    // Reset when the window grows to desktop width
    var onResize = function (e) { if (e.matches) { setMenu(false); } };
    if (desktopQuery.addEventListener) { desktopQuery.addEventListener("change", onResize); }
    else if (desktopQuery.addListener) { desktopQuery.addListener(onResize); } // older Safari
  }

  /* ===================================================================
     3. HIGHLIGHT THE CURRENT SECTION IN THE MENU
     =================================================================== */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));

  if ("IntersectionObserver" in window && navLinks.length) {
    var linkById = {};
    navLinks.forEach(function (link) { linkById[link.getAttribute("href").slice(1)] = link; });

    // Sections that have no menu item of their own light up the closest menu item
    var menuFor = { home: null };

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navLinks.forEach(function (l) { l.removeAttribute("aria-current"); });
        var id = entry.target.id;
        var active = linkById[id] || (menuFor[id] ? linkById[menuFor[id]] : null);
        if (active) { active.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-35% 0px -60% 0px" }); // a section counts as "current" near the middle of the screen

    Array.prototype.forEach.call(document.querySelectorAll("main section[id]"), function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ===================================================================
     4. FADE-IN ON SCROLL
     (The CSS already switches this off for people who prefer reduced motion.)
     =================================================================== */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    // Very old browsers: just show everything
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ===================================================================
     5. MISSING IMAGE FALLBACK
     If a photo file is missing or broken, the soft background and label
     in styles.css take its place so the layout never collapses.
     =================================================================== */
  document.querySelectorAll(".photo img").forEach(function (img) {
    var markMissing = function () {
      var box = img.closest(".photo");
      if (box) { box.classList.add("img-missing"); }
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) { markMissing(); }
    img.addEventListener("error", markMissing);
  });

  /* ===================================================================
     6. RSVP FORM
     =================================================================== */
  var form = byId("rsvp-form");
  if (!form) { return; }

  var statusBox = byId("form-status");
  var errorSummary = byId("error-summary");
  var submitButton = byId("rsvp-submit");
  var attendingDetails = byId("attending-details");
  var guestCountInput = byId("guest-count");
  var attendanceRadios = form.querySelectorAll('input[name="attendance"]');

  /* ---- Small DOM helpers (we use textContent, never innerHTML, so nothing a guest types can run as code) ---- */
  function el(tag, text, className) {
    var node = document.createElement(tag);
    if (text) { node.textContent = text; }
    if (className) { node.className = className; }
    return node;
  }
  function emailLink() {
    var a = el("a", CONFIG.contactEmail);
    a.href = "mailto:" + CONFIG.contactEmail;
    return a;
  }
  function clearBox(box) {
    box.hidden = true;
    while (box.firstChild) { box.removeChild(box.firstChild); }
  }
  function showBox(box) {
    box.hidden = false;
    box.focus();
    box.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  /* ---- What does the guest say about attending? ---- */
  function attendanceValue() {
    var chosen = form.querySelector('input[name="attendance"]:checked');
    return chosen ? chosen.value : "";
  }
  function isAttending() { return attendanceValue() === "Attending"; }

  /* Hide (and switch off) the guest-detail fields when someone can't attend.
     "disabled" fields are skipped by validation and not sent. */
  function updateAttendingFields() {
    var notAttending = attendanceValue() === "Unable to attend";
    attendingDetails.hidden = notAttending;
    attendingDetails.disabled = notAttending;
  }
  attendanceRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      updateAttendingFields();
      validateField(fieldRules[3]); // re-check the attendance question
    });
  });

  /* ---- Validation rules ----
     Each rule: the input id, where its error text goes, and a function that
     returns an error message (or "" if the answer is fine).
     REMEMBER: this is for helping guests. It is NOT a security control,
     because anyone can bypass browser checks. */
  var fieldRules = [
    {
      id: "rsvp-name", errorId: "rsvp-name-error",
      check: function (input) {
        return input.value.trim() === "" ? "Please enter your full name." : "";
      }
    },
    {
      id: "rsvp-email", errorId: "rsvp-email-error",
      check: function (input) {
        var value = input.value.trim();
        if (value === "") { return "Please enter your email address."; }
        // Simple shape check: something@something.something
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return "That email address doesn't look quite right. It should look like name@example.com.";
        }
        return "";
      }
    },
    {
      id: "invite-code", errorId: "invite-code-error",
      check: function (input) {
        var typed = input.value.trim().toLowerCase();
        if (CONFIG.invitationCode === "") { return ""; } // check switched off
        if (typed === "") {
          return CONFIG.invitationCodeRequired ? "Please enter the code from your invitation." : "";
        }
        if (typed !== CONFIG.invitationCode.trim().toLowerCase()) {
          return "That code doesn't match. Please check your invitation and try again.";
        }
        return "";
      }
    },
    {
      id: "attend-yes", errorId: "attendance-error", group: "attendance",
      check: function () {
        return attendanceValue() === "" ? "Please tell us whether you can attend." : "";
      }
    },
    {
      id: "guest-count", errorId: "guest-count-error", onlyWhenAttending: true,
      check: function (input) {
        var max = parseInt(input.getAttribute("max"), 10) || 8;
        var raw = input.value.trim();
        if (raw === "") { return "Please enter how many people are in your party."; }
        var number = Number(raw);
        if (!/^\d+$/.test(raw) || number < 1) { return "Please enter a whole number, 1 or more."; }
        if (number > max) {
          return "The most we can accept in one reply is " + max + ". Please email us if your party is bigger.";
        }
        return "";
      }
    },
    {
      id: "extra-guests", errorId: "extra-guests-error", onlyWhenAttending: true,
      check: function (input) {
        var count = parseInt(guestCountInput.value, 10) || 1;
        if (count > 1 && input.value.trim() === "") {
          return "Your party is " + count + " people, so please add the names of the other guests.";
        }
        return "";
      }
    },
    {
      id: "privacy-ack", errorId: "privacy-ack-error",
      check: function (input) {
        return input.checked ? "" : "Please tick the box to confirm you've read the privacy information.";
      }
    }
  ];

  /* Show or clear the error for one field. Returns the message (or ""). */
  function validateField(rule) {
    var input = byId(rule.id);
    var errorEl = byId(rule.errorId);
    if (!input || !errorEl) { return ""; }

    // Skip fields that are switched off (guest who can't attend)
    if (rule.onlyWhenAttending && (attendingDetails.disabled || !isAttending() && attendanceValue() !== "")) {
      errorEl.hidden = true;
      input.removeAttribute("aria-invalid");
      return "";
    }

    var message = rule.check(input);
    errorEl.textContent = message;
    errorEl.hidden = message === "";

    // Mark the input(s) as invalid for screen readers and styling
    var targets = rule.group ? form.querySelectorAll('input[name="' + rule.group + '"]') : [input];
    Array.prototype.forEach.call(targets, function (t) {
      if (message) { t.setAttribute("aria-invalid", "true"); }
      else { t.removeAttribute("aria-invalid"); }
    });
    return message;
  }

  /* Check on leaving a field, and re-check as the guest fixes a mistake */
  fieldRules.forEach(function (rule) {
    var input = byId(rule.id);
    if (!input || rule.group) { return; }
    input.addEventListener("blur", function () { validateField(rule); });
    input.addEventListener(input.type === "checkbox" ? "change" : "input", function () {
      if (input.getAttribute("aria-invalid") === "true") { validateField(rule); }
    });
  });
  // Changing the party size can change whether names are needed
  guestCountInput.addEventListener("input", function () {
    var namesRule = fieldRules[5];
    if (byId(namesRule.id).getAttribute("aria-invalid") === "true") { validateField(namesRule); }
  });

  /* Check everything; returns a list of {id, message} for the summary */
  function validateAll() {
    var problems = [];
    fieldRules.forEach(function (rule) {
      var message = validateField(rule);
      if (message) { problems.push({ id: rule.id, message: message }); }
    });
    return problems;
  }

  /* ---- Messages ---- */
  function showErrorSummary(problems) {
    clearBox(statusBox);
    clearBox(errorSummary);
    errorSummary.appendChild(el("h3", "Please check your answers"));
    errorSummary.appendChild(el("p", "There " + (problems.length === 1 ? "is 1 thing" : "are " + problems.length + " things") + " to fix before we can send your RSVP:"));
    var list = el("ul");
    problems.forEach(function (problem) {
      var item = el("li");
      var link = el("a", problem.message);
      link.href = "#" + problem.id;
      // Move keyboard focus to the field itself (the plain anchor jump alone doesn't focus it everywhere)
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var target = byId(problem.id);
        if (target) { target.focus(); target.scrollIntoView({ block: "center" }); }
      });
      item.appendChild(link);
      list.appendChild(item);
    });
    errorSummary.appendChild(list);
    showBox(errorSummary);
  }

  function showSendError(detail) {
    clearBox(statusBox);
    clearBox(errorSummary);
    errorSummary.appendChild(el("h3", "Sorry, your RSVP wasn't sent"));
    errorSummary.appendChild(el("p", detail || "Something went wrong while sending. Nothing has been lost from the form, so you can try again."));
    var p = el("p", "If it keeps happening, please email us at ");
    p.appendChild(emailLink());
    p.appendChild(document.createTextNode(" instead."));
    errorSummary.appendChild(p);
    showBox(errorSummary);
  }

  function showNotConnected() {
    clearBox(statusBox);
    clearBox(errorSummary);
    errorSummary.appendChild(el("h3", "The RSVP form isn't switched on yet"));
    errorSummary.appendChild(el("p", "Nothing has been sent. Please email us your reply instead at "));
    errorSummary.lastChild.appendChild(emailLink());
    errorSummary.lastChild.appendChild(document.createTextNode("."));
    errorSummary.appendChild(el("p", "(Website owner: replace YOUR_FORM_ID in the form's action in index.html. See the README, \"Setting up Formspree\".)"));
    showBox(errorSummary);
  }

  function showSuccess(firstName, attending) {
    clearBox(errorSummary);
    clearBox(statusBox);
    statusBox.appendChild(el("h3", "Thank you" + (firstName ? ", " + firstName : "") + "!"));
    statusBox.appendChild(el("p", attending
      ? "Your RSVP has been sent and we can't wait to celebrate with you."
      : "Your reply has been sent. We're sorry you can't be there, and we'll be thinking of you on the day."));
    var p = el("p", "Need to change something? Send the form again, or email us at ");
    p.appendChild(emailLink());
    p.appendChild(document.createTextNode("."));
    statusBox.appendChild(p);
    showBox(statusBox);
  }

  function setSending(sending) {
    submitButton.disabled = sending;
    submitButton.textContent = sending ? "Sending..." : "Send my RSVP";
    form.setAttribute("aria-busy", String(sending));
  }

  /* ---- Submit ---- */
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // we send it ourselves so we can show friendly messages

    var problems = validateAll();
    if (problems.length) {
      showErrorSummary(problems);
      return;
    }

    // Hidden spam trap: real people never fill it in. Bots do.
    var trap = form.querySelector('input[name="_gotcha"]');
    if (trap && trap.value !== "") {
      showSuccess("", true); // look like it worked, send nothing
      return;
    }

    var action = form.getAttribute("action") || "";
    if (action.indexOf(CONFIG.placeholderFormId) !== -1 || action === "") {
      showNotConnected(); // be honest: nothing is sent or stored
      return;
    }

    var firstName = byId("rsvp-name").value.trim().split(/\s+/)[0];
    var attending = isAttending();
    var data = new FormData(form);

    // Give up if the form service doesn't answer
    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, CONFIG.sendTimeoutMs) : null;

    setSending(true);
    fetch(action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }, // asks Formspree to reply with data instead of redirecting
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (response.ok) {
          form.reset();            // clear personal details out of the page
          updateAttendingFields();
          form.querySelectorAll("[aria-invalid]").forEach(function (n) { n.removeAttribute("aria-invalid"); });
          showSuccess(firstName, attending);
          return null;
        }
        // Formspree sends reasons as JSON where it can (e.g. monthly limit reached)
        return response.json().then(function (body) {
          var reason = body && body.errors && body.errors.length
            ? body.errors.map(function (e) { return e.message; }).join(" ")
            : "";
          showSendError(reason);
        }, function () { showSendError(); });
      })
      .catch(function () { showSendError(); })
      .then(function () {
        if (timer) { clearTimeout(timer); }
        setSending(false);
      });
  });

  // Set the starting state of the form
  updateAttendingFields();
})();
