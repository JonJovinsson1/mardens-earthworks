(function () {
  "use strict";

  const BUSINESS_PHONE_E164 = "+61426407598";
  const BUSINESS_EMAIL = "marsdenearthworks@hotmail.com";

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  const menuBtn = document.querySelector(".menu-toggle");
  const navDrawer = document.getElementById("primary-nav");

  function setMenuOpen(isOpen) {
    if (!menuBtn || !navDrawer) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navDrawer.classList.toggle("is-open", isOpen);
  }

  if (menuBtn && navDrawer) {
    menuBtn.addEventListener("click", function () {
      const currentlyOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  // Interactive Before / After Site Cut Slider
  const cutStage = document.getElementById("site-cut-stage");
  const cutSlider = document.getElementById("site-cut-slider");

  if (cutStage && cutSlider) {
    let currentSplit = 52;
    let dragging = false;

    function setSplit(pct) {
      const clamped = Math.max(12, Math.min(88, Math.round(pct)));
      currentSplit = clamped;
      cutStage.style.setProperty("--split", clamped + "%");
      cutSlider.setAttribute("aria-valuenow", String(clamped));
    }

    function updateFromClientX(clientX) {
      const rect = cutStage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

    cutSlider.addEventListener("pointerdown", function (event) {
      dragging = true;
      if (cutSlider.setPointerCapture) {
        cutSlider.setPointerCapture(event.pointerId);
      }
      updateFromClientX(event.clientX);
    });

    cutSlider.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      updateFromClientX(event.clientX);
    });

    function stopDrag(event) {
      if (!dragging) return;
      dragging = false;
      if (event && cutSlider.releasePointerCapture && cutSlider.hasPointerCapture(event.pointerId)) {
        cutSlider.releasePointerCapture(event.pointerId);
      }
    }

    cutSlider.addEventListener("pointerup", stopDrag);
    cutSlider.addEventListener("pointercancel", stopDrag);

    cutStage.addEventListener("click", function (event) {
      if (event.target.closest("#site-cut-slider")) return;
      updateFromClientX(event.clientX);
    });

    cutSlider.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSplit(currentSplit - 5);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSplit(currentSplit + 5);
      } else if (event.key === "Home") {
        event.preventDefault();
        setSplit(12);
      } else if (event.key === "End") {
        event.preventDefault();
        setSplit(88);
      }
    });
  }

  // Interactive Service Area Explorer
  const suburbButtons = document.querySelectorAll(".suburb-btn");
  const mapPins = document.querySelectorAll(".map-pin");
  const areaTitleEl = document.getElementById("area-selected-title");
  const areaNoteEl = document.getElementById("area-selected-note");
  const areaQuoteBtn = document.getElementById("area-quote-btn");
  const suburbInput = document.getElementById("customer-suburb");
  const nameInput = document.getElementById("customer-name");

  let activeSuburb = "Carramar";

  function selectArea(suburb, pinId, note, sourceBtn) {
    activeSuburb = suburb;

    suburbButtons.forEach(function (btn) {
      const match = sourceBtn ? btn === sourceBtn : btn.dataset.suburb === suburb;
      btn.classList.toggle("is-active", match);
    });

    mapPins.forEach(function (pin) {
      pin.classList.toggle("is-active", pin.dataset.pinId === pinId);
    });

    if (areaTitleEl) areaTitleEl.textContent = suburb;
    if (areaNoteEl) areaNoteEl.textContent = note;
    if (areaQuoteBtn) areaQuoteBtn.textContent = "Quote for " + suburb + " \u2192";
  }

  suburbButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectArea(btn.dataset.suburb || "", btn.dataset.pin || "", btn.dataset.note || "", btn);
    });
  });

  mapPins.forEach(function (pin) {
    function activatePin() {
      const pinId = pin.dataset.pinId || "";
      const suburb = pin.dataset.suburb || "";
      const note = pin.dataset.note || "";
      const firstBtn = Array.from(suburbButtons).find(function (b) {
        return b.dataset.pin === pinId;
      }) || null;
      selectArea(suburb, pinId, note, firstBtn);
    }

    pin.addEventListener("click", activatePin);
    pin.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activatePin();
      }
    });
  });

  if (areaQuoteBtn && suburbInput) {
    areaQuoteBtn.addEventListener("click", function () {
      suburbInput.value = activeSuburb;
      suburbInput.removeAttribute("aria-invalid");
      const suburbErr = document.getElementById("customer-suburb-error");
      if (suburbErr) suburbErr.textContent = "";
      if (nameInput) {
        setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 350);
      }
    });
  }

  // Quote Form Validation & Summary Builder
  const form = document.getElementById("quote-form");
  const outputBox = document.getElementById("quote-output");
  const summaryEl = document.getElementById("quote-summary-text");
  const mailtoLink = document.getElementById("quote-mailto-link");
  const smsLink = document.getElementById("quote-sms-link");
  const copyBtn = document.getElementById("quote-copy-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (!form || !outputBox || !summaryEl || !mailtoLink || !smsLink || !copyBtn) {
    return;
  }

  const fields = {
    name: document.getElementById("customer-name"),
    phone: document.getElementById("customer-phone"),
    suburb: document.getElementById("customer-suburb"),
    service: document.getElementById("service-needed"),
    timeframe: document.getElementById("job-timeframe"),
    access: document.getElementById("access-width"),
    details: document.getElementById("job-details")
  };

  function setFieldError(input, message) {
    if (!input) return;
    const errorEl = document.getElementById(input.id + "-error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateForm() {
    let firstInvalid = null;

    const nameVal = fields.name.value.trim();
    if (!nameVal) {
      setFieldError(fields.name, "Please enter your name.");
      firstInvalid = firstInvalid || fields.name;
    } else {
      setFieldError(fields.name, "");
    }

    const phoneVal = fields.phone.value.trim();
    const digitCount = phoneVal.replace(/\D/g, "").length;
    if (!phoneVal) {
      setFieldError(fields.phone, "Please enter a contact phone number.");
      firstInvalid = firstInvalid || fields.phone;
    } else if (digitCount < 8) {
      setFieldError(fields.phone, "Please enter a valid phone number (at least 8 digits).");
      firstInvalid = firstInvalid || fields.phone;
    } else {
      setFieldError(fields.phone, "");
    }

    const suburbVal = fields.suburb.value.trim();
    if (!suburbVal) {
      setFieldError(fields.suburb, "Please enter the suburb or town for the job.");
      firstInvalid = firstInvalid || fields.suburb;
    } else {
      setFieldError(fields.suburb, "");
    }

    const serviceVal = fields.service.value.trim();
    if (!serviceVal) {
      setFieldError(fields.service, "Please choose the type of work needed.");
      firstInvalid = firstInvalid || fields.service;
    } else {
      setFieldError(fields.service, "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      name: nameVal,
      phone: phoneVal,
      suburb: suburbVal,
      service: serviceVal,
      timeframe: fields.timeframe ? fields.timeframe.value.trim() : "",
      access: fields.access ? fields.access.value.trim() : "",
      details: fields.details ? fields.details.value.trim() : ""
    };
  }

  Object.values(fields).forEach(function (input) {
    if (!input) return;
    const eventName = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, function () {
      if (input.getAttribute("aria-invalid") === "true") {
        setFieldError(input, "");
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (copyFeedback) copyFeedback.textContent = "";

    const data = validateForm();
    if (!data) {
      outputBox.hidden = true;
      return;
    }

    const lines = [
      "Quote Request - Marsden Earthworks",
      "Name: " + data.name,
      "Phone: " + data.phone,
      "Suburb / Town: " + data.suburb,
      "Service: " + data.service,
      "Timeframe: " + (data.timeframe || "Flexible"),
      "Access / Gate Width: " + (data.access || "Not specified"),
      "Details: " + (data.details || "Not specified")
    ];
    const messageBody = lines.join("\n");

    summaryEl.textContent = messageBody;

    const subject = "Quote Request (" + data.service + " - " + data.suburb + ")";
    mailtoLink.href =
      "mailto:" +
      encodeURIComponent(BUSINESS_EMAIL) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(messageBody);

    smsLink.href =
      "sms:" +
      BUSINESS_PHONE_E164 +
      "?&body=" +
      encodeURIComponent(messageBody);

    outputBox.hidden = false;
    outputBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  copyBtn.addEventListener("click", function () {
    const text = summaryEl.textContent || "";
    if (!text) return;

    function showCopied() {
      if (copyFeedback) copyFeedback.textContent = "Copied to clipboard.";
    }

    function showFailed() {
      if (copyFeedback) copyFeedback.textContent = "Select and copy the text above.";
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {
        fallbackCopy(text) ? showCopied() : showFailed();
      });
    } else {
      fallbackCopy(text) ? showCopied() : showFailed();
    }
  });

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }
})();
