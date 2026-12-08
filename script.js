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
      setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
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

  // Hero crossfading slideshow
  const slides = document.querySelectorAll(".hero-slide");
  const slideDots = document.querySelectorAll(".hero-slide-dot");
  if (slides.length > 1) {
    let slideIndex = 0;
    let timerId = null;

    function showSlide(nextIndex) {
      slideIndex = nextIndex % slides.length;
      slides.forEach(function (s, idx) {
        s.classList.toggle("is-active", idx === slideIndex);
      });
      slideDots.forEach(function (d, idx) {
        d.classList.toggle("is-active", idx === slideIndex);
      });
    }

    function startTimer() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      clearInterval(timerId);
      timerId = setInterval(function () {
        showSlide(slideIndex + 1);
      }, 5500);
    }

    slideDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const idx = Number(dot.dataset.slide || 0);
        showSlide(idx);
        startTimer();
      });
    });

    startTimer();
  }

  // Service Detail Slide-Over Drawer
  const SERVICE_DATA = {
    backyard: {
      eyebrow: "01 · 1.8t Mini Excavator",
      title: "Backyard Clean-Ups",
      optionValue: "Backyard Clean-Ups & Tight Access",
      summary: "Clearing overgrown lawns, old roots, green waste, sand mounds, and rubble through tight residential side access — left flat and ready for paving, turf, or landscaping.",
      machine: "1.8t Mini Excavator (+ Huski 6 if open)",
      access: "~1.0m side gate",
      points: [
        "Tight side-gate access without damaging surrounding paving or eaves",
        "Stripping dead turf, roots, couch grass, and mixed builder's debris",
        "Rough grading and levelling to your finished yard heights"
      ],
      faqs: [
        { q: "Can you get into a standard narrow backyard?", a: "Yes — the 1.8t mini excavator fits through standard ~1.0m side access gates and works cleanly along boundary fences." },
        { q: "Do you leave it ready for new turf or pavers?", a: "Yes — we trim to the level you need for turf prep, paving roadbase, or landscaping." }
      ]
    },
    formwork: {
      eyebrow: "02 · Concreter Prep",
      title: "Formwork for Concreters",
      optionValue: "Formwork for Concreters",
      summary: "Accurate sub-base prep, boxing-ready pads, and cut-and-fill trims so your concreter can drop formwork and pour straight away without delays.",
      machine: "Toyota Huski 6 + 1.8t Excavator",
      access: "~1.4m clear (or ~1.0m tight)",
      points: [
        "Driveways, crossovers, footpaths, alfrescos, and shed slabs",
        "Cut-and-fill trims matched to finish concrete height and fall",
        "Clean edges along existing limestone walls, kerbs, and fences"
      ],
      faqs: [
        { q: "Do you work alongside concreting crews?", a: "Yes — we regularly prep slabs and driveways ahead of concreters so boxing goes down fast on pour week." },
        { q: "Can you spread roadbase or sand before boxing?", a: "Yes — the Huski 6 spreads and levels sub-base material cleanly across the pad." }
      ]
    },
    footings: {
      eyebrow: "03 · Precision Digging",
      title: "Footings & Trenching",
      optionValue: "Footings & Trenching",
      summary: "Dead-straight, square-cut footing trenches dug neatly to builders' hurdles and string lines in Perth sand and coastal limestone.",
      machine: "1.8t Mini Excavator",
      access: "~1.0m side gate",
      points: [
        "House extensions, patios, carports, and shed slab edge beams",
        "Retaining wall footings and boundary fence trenches",
        "Clean trench bottoms and neat spoil placement alongside"
      ],
      faqs: [
        { q: "Can you dig right up against an existing wall or fence?", a: "Yes — compact zero/short-tail swing lets us trench neatly beside existing homes and Colorbond fences." },
        { q: "Do you dig to laser or string-line depth?", a: "Yes — bring your plans or string lines and we cut straight to your marked depth." }
      ]
    },
    "site-cleans": {
      eyebrow: "04 · Handover Ready",
      title: "Site Cleans & Final Trim",
      optionValue: "Site Cleans & Final Trim",
      summary: "Builder's cleans, block clearing, and flat final trims across residential and coastal lots from Carramar up to Lancelin.",
      machine: "Toyota Huski 6 Skid Steer",
      access: "~1.4m clear",
      points: [
        "Clearing builder's rubble, timber offcuts, bricks, and spoil piles",
        "Scrub and weed clearing on vacant coastal and metro blocks",
        "Final flat sand trim leaving neat edges along fences and walls"
      ],
      faqs: [
        { q: "Do you cover coastal blocks up north?", a: "Yes — we work right up the corridor through Yanchep, Two Rocks, Guilderton, Seabird, and Lancelin." },
        { q: "How fast can a standard residential clean be turned around?", a: "Most residential site cleans are knocked over in half a day to a day depending on spoil volume." }
      ]
    },
    "site-cuts": {
      eyebrow: "05 · Heavy Plant & Bulk Cuts",
      title: "Site Cuts & Level Pads",
      optionValue: "Site Cuts & Level Pads",
      summary: "Full house pads, cut-and-fill balancing, and level site cuts across sloping metro and coastal blocks using larger excavators, rollers, and tippers alongside our compact gear.",
      machine: "5t–14t+ Excavators, Rollers & Huski 6",
      access: "Open / Full Site (or ~1.4m)",
      points: [
        "Full house site cuts, granny flat pads, and large shed builds",
        "Taking high ground down and balancing sand across the lot",
        "Laser-levelled, compacted pads ready for slab boxing"
      ],
      faqs: [
        { q: "Do you handle bigger house pads as well as tight yards?", a: "Yes — we run larger 5t–14t+ excavators, rollers, and tipper trucks for full site cuts alongside our 1.8t and Huski 6 gear." },
        { q: "Do you work from site plans?", a: "Yes — share your pad RL or slope dimensions when quoting." }
      ]
    },
    trenches: {
      eyebrow: "06 · Services & Drainage",
      title: "Drainage & Service Trenches",
      optionValue: "Drainage & Service Trenches",
      summary: "Clean narrow trenches for stormwater, soakwells, power conduits, reticulation, and plumbing around existing structures.",
      machine: "1.8t Mini Excavator",
      access: "~1.0m side gate",
      points: [
        "Stormwater pipe and soakwell excavations",
        "Electrical, NBN, and water service trenching",
        "Careful digging near established paving and walls"
      ],
      faqs: [
        { q: "Do you dig holes for stormwater soakwells?", a: "Yes — we excavate neat pits sized for residential soakwells." },
        { q: "Can you trench down narrow side paths?", a: "Yes — the 1.8t excavator is built for narrow side passages." }
      ]
    },
    compacting: {
      eyebrow: "07 · Sub-Base Prep",
      title: "Compacting & Roadbase",
      optionValue: "Compacting & Roadbase",
      summary: "Spreading and prepping limestone, cracker dust, or clean fill sand so driveways, sheds, and pads stay solid.",
      machine: "Toyota Huski 6 Skid Steer",
      access: "~1.4m clear",
      points: [
        "Spreading delivered roadbase, limestone, or sand evenly",
        "Prepping sub-bases for pavers, concrete, and artificial turf",
        "Backfilling and levelling behind new retaining walls"
      ],
      faqs: [
        { q: "Can you spread materials delivered to the verge?", a: "Yes — have your sand or roadbase dropped out front and we barrow/bucket it straight in." },
        { q: "Do you trim to fall away from the house?", a: "Yes — we grade falls cleanly away from walls and slabs." }
      ]
    },
    "post-holes": {
      eyebrow: "08 · Augering",
      title: "Post Hole Digging",
      optionValue: "Post Hole Digging",
      summary: "Consistent, straight post holes for Colorbond boundary fencing, retaining posts, carports, and pergolas.",
      machine: "1.8t Mini Excavator w/ Auger",
      access: "~1.0m side gate",
      points: [
        "Boundary fence runs and retaining post footings",
        "Patio, pergola, and verandah pier holes",
        "Drilling cleanly through Perth sand and coastal limestone"
      ],
      faqs: [
        { q: "How close to the boundary fence line can you bore?", a: "The mini excavator lets us position the auger cleanly right along boundary lines." },
        { q: "Do you handle limestone ground?", a: "Yes — northern coastal limestone is standard work for us." }
      ]
    },
    spoil: {
      eyebrow: "09 · Pools & Bulk Earthmoving",
      title: "Pool Digs & Bulk Haulage",
      optionValue: "Pool Excavations & Bulk Earthmoving",
      summary: "In-ground pool excavations, rock breaking, bulk spoil cartage, and tipper load-outs on metro and coastal blocks from Perth to Lancelin.",
      machine: "Larger Excavators, Tippers & Huski 6",
      access: "Open / Full Site (or ~1.4m)",
      points: [
        "In-ground fibreglass and concrete pool excavations dug to plan",
        "Bulk cartage of excess sand, limestone rubble, and builder's spoil",
        "Loading skip bins or tipper trucks cleanly off site"
      ],
      faqs: [
        { q: "Can you dig to a pool builder's exact shell dimensions?", a: "Yes — bring your pool plan and levels and we dig cleanly to depth and clearances." },
        { q: "Can you cart excess sand or limestone away?", a: "Yes — we run tipper trucks for bulk spoil removal as well as loading skip bins." }
      ]
    }
  };

  const drawer = document.getElementById("service-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerSummary = document.getElementById("drawer-summary");
  const drawerMachine = document.getElementById("drawer-machine");
  const drawerAccess = document.getElementById("drawer-access");
  const drawerPoints = document.getElementById("drawer-points");
  const drawerFaqs = document.getElementById("drawer-faqs");
  const drawerQuoteBtn = document.getElementById("drawer-quote-btn");
  const serviceSelect = document.getElementById("service-needed");

  let activeServiceOption = "";
  let lastTriggerBtn = null;

  function openServiceDrawer(key, trigger) {
    const info = SERVICE_DATA[key];
    if (!info || !drawer || !backdrop) return;
    lastTriggerBtn = trigger || null;
    activeServiceOption = info.optionValue;

    if (drawerEyebrow) drawerEyebrow.textContent = info.eyebrow;
    if (drawerTitle) drawerTitle.textContent = info.title;
    if (drawerSummary) drawerSummary.textContent = info.summary;
    if (drawerMachine) drawerMachine.textContent = info.machine;
    if (drawerAccess) drawerAccess.textContent = info.access;

    if (drawerPoints) {
      drawerPoints.innerHTML = "";
      info.points.forEach(function (pt) {
        const li = document.createElement("li");
        li.textContent = pt;
        drawerPoints.appendChild(li);
      });
    }

    if (drawerFaqs) {
      drawerFaqs.innerHTML = "";
      info.faqs.forEach(function (faq) {
        const wrap = document.createElement("div");
        wrap.className = "drawer-faq-item";
        const h4 = document.createElement("h4");
        h4.textContent = faq.q;
        const p = document.createElement("p");
        p.textContent = faq.a;
        wrap.appendChild(h4);
        wrap.appendChild(p);
        drawerFaqs.appendChild(wrap);
      });
    }

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.classList.add("drawer-open");
    if (drawerClose) drawerClose.focus();
  }

  function closeServiceDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  }

  document.querySelectorAll("[data-service-key]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openServiceDrawer(btn.dataset.serviceKey || "", btn);
    });
  });

  if (drawerClose) drawerClose.addEventListener("click", closeServiceDrawer);
  if (backdrop) backdrop.addEventListener("click", closeServiceDrawer);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && drawer && !drawer.hidden) {
      closeServiceDrawer();
    }
  });

  if (drawerQuoteBtn) {
    drawerQuoteBtn.addEventListener("click", function () {
      if (serviceSelect && activeServiceOption) {
        serviceSelect.value = activeServiceOption;
        serviceSelect.removeAttribute("aria-invalid");
        const err = document.getElementById("service-needed-error");
        if (err) err.textContent = "";
      }
      if (drawer && backdrop) {
        drawer.hidden = true;
        backdrop.hidden = true;
        document.body.classList.remove("drawer-open");
      }
      const quoteSection = document.getElementById("quote");
      if (quoteSection) quoteSection.scrollIntoView({ behavior: "smooth" });
      const nameField = document.getElementById("customer-name");
      if (nameField) {
        setTimeout(function () {
          nameField.focus({ preventScroll: true });
        }, 350);
      }
    });
  }

  // Gate-Width Fit Checker
  const accessBtns = document.querySelectorAll(".access-btn");
  const accessResultEl = document.getElementById("access-result");
  accessBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      accessBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      if (accessResultEl) {
        accessResultEl.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = btn.textContent + ": ";
        accessResultEl.appendChild(strong);
        accessResultEl.appendChild(document.createTextNode(btn.dataset.accessMsg || ""));
      }
    });
  });

  // Before / After Site Cut Slider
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
      setSplit(((clientX - rect.left) / rect.width) * 100);
    }

    cutSlider.addEventListener("pointerdown", function (event) {
      dragging = true;
      if (cutSlider.setPointerCapture) cutSlider.setPointerCapture(event.pointerId);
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

  // Real Leaflet Satellite Map + Suburb Explorer
  const suburbButtons = document.querySelectorAll(".suburb-btn");
  const areaTitleEl = document.getElementById("area-selected-title");
  const areaNoteEl = document.getElementById("area-selected-note");
  const areaQuoteBtn = document.getElementById("area-quote-btn");
  const suburbInput = document.getElementById("customer-suburb");
  const nameInput = document.getElementById("customer-name");
  const mapEl = document.getElementById("leaflet-map");

  let activeSuburb = "Carramar";
  let leafletMap = null;
  const markersBySuburb = {};

  if (mapEl && window.L) {
    try {
      leafletMap = window.L.map(mapEl, {
        center: [-31.48, 115.62],
        zoom: 9,
        scrollWheelZoom: false
      });

      window.L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri",
          maxZoom: 18
        }
      ).addTo(leafletMap);

      // 50 km metro coverage radius around Carramar base
      window.L.circle([-31.7046, 115.7756], {
        radius: 50000,
        color: "#d6a24c",
        weight: 1.5,
        dashArray: "6 6",
        fillColor: "#d6a24c",
        fillOpacity: 0.06
      }).addTo(leafletMap);

      // Northern coastal corridor line Carramar -> Yanchep -> Guilderton -> Lancelin
      window.L.polyline(
        [
          [-31.7046, 115.7756],
          [-31.6130, 115.6910],
          [-31.5500, 115.6330],
          [-31.4970, 115.5880],
          [-31.3400, 115.4970],
          [-31.2750, 115.4420],
          [-31.1160, 115.3770],
          [-31.0156, 115.3315]
        ],
        {
          color: "#d95d1e",
          weight: 2.5,
          dashArray: "6 6",
          opacity: 0.9
        }
      ).addTo(leafletMap);

      suburbButtons.forEach(function (btn) {
        const suburb = btn.dataset.suburb || "";
        const lat = Number(btn.dataset.lat);
        const lng = Number(btn.dataset.lng);
        if (!suburb || Number.isNaN(lat) || Number.isNaN(lng)) return;

        const isBase = suburb === "Carramar";
        const marker = window.L.circleMarker([lat, lng], {
          radius: isBase ? 8 : 5.5,
          color: "#090a0b",
          weight: 2,
          fillColor: isBase ? "#d95d1e" : "#d6a24c",
          fillOpacity: 1
        }).addTo(leafletMap);

        if (suburb === "Carramar" || suburb === "Lancelin" || suburb === "Yanchep" || suburb === "Perth") {
          marker.bindTooltip(isBase ? "Carramar (Base)" : suburb, {
            permanent: true,
            direction: "right",
            offset: [8, 0],
            className: "map-pin-label"
          });
        } else {
          marker.bindTooltip(suburb, {
            direction: "top",
            offset: [0, -6],
            className: "map-pin-label"
          });
        }

        marker.on("click", function () {
          selectSuburb(btn);
        });

        markersBySuburb[suburb] = marker;
      });
    } catch (_err) {
      if (mapEl) {
        mapEl.innerHTML =
          '<div style="padding:2rem;color:#9aa2aa;font-family:monospace;font-size:0.85rem;">Map unavailable offline — servicing Carramar, Perth Metro &amp; coastal corridor up to Lancelin.</div>';
      }
    }
  } else if (mapEl) {
    mapEl.innerHTML =
      '<div style="padding:2rem;color:#9aa2aa;font-family:monospace;font-size:0.85rem;">Servicing Carramar, Perth Metro &amp; coastal corridor up to Lancelin.</div>';
  }

  function selectSuburb(btn) {
    if (!btn) return;
    const suburb = btn.dataset.suburb || "";
    const note = btn.dataset.note || "";
    const lat = Number(btn.dataset.lat);
    const lng = Number(btn.dataset.lng);
    const zoom = Number(btn.dataset.zoom || 12);

    activeSuburb = suburb;

    suburbButtons.forEach(function (b) {
      b.classList.toggle("is-active", b === btn);
    });

    if (areaTitleEl) areaTitleEl.textContent = suburb;
    if (areaNoteEl) areaNoteEl.textContent = note;
    if (areaQuoteBtn) areaQuoteBtn.textContent = "Quote for " + suburb + " \u2192";

    Object.keys(markersBySuburb).forEach(function (key) {
      const m = markersBySuburb[key];
      const selected = key === suburb;
      m.setStyle({
        radius: selected ? 9 : key === "Carramar" ? 7.5 : 5.5,
        fillColor: selected ? "#d95d1e" : "#d6a24c",
        color: selected ? "#ffffff" : "#090a0b"
      });
    });

    if (leafletMap && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      leafletMap.flyTo([lat, lng], zoom, { duration: 0.65 });
    }
  }

  suburbButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectSuburb(btn);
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

  // Photo picker preview text
  const photoInput = document.getElementById("site-photos");
  const photoDropText = document.getElementById("file-drop-text");
  let selectedPhotoNames = [];

  if (photoInput && photoDropText) {
    photoInput.addEventListener("change", function () {
      const files = Array.from(photoInput.files || []);
      selectedPhotoNames = files.map(function (f) {
        return f.name;
      });
      if (selectedPhotoNames.length === 0) {
        photoDropText.textContent = "Select photos of the site or gate access";
      } else if (selectedPhotoNames.length === 1) {
        photoDropText.textContent = "Selected: " + selectedPhotoNames[0];
      } else {
        photoDropText.textContent =
          selectedPhotoNames.length + " photos selected (" + selectedPhotoNames.join(", ") + ")";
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
    email: document.getElementById("customer-email"),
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
      setFieldError(fields.suburb, "Please enter your suburb or town.");
      firstInvalid = firstInvalid || fields.suburb;
    } else {
      setFieldError(fields.suburb, "");
    }

    const serviceVal = fields.service.value.trim();
    if (!serviceVal) {
      setFieldError(fields.service, "Please choose a service.");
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
      email: fields.email ? fields.email.value.trim() : "",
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
      "Phone: " + data.phone
    ];
    if (data.email) lines.push("Email: " + data.email);
    lines.push("Suburb: " + data.suburb);
    lines.push("Service: " + data.service);
    lines.push("Timeframe: " + (data.timeframe || "Flexible"));
    lines.push("Access / Gate Width: " + (data.access || "Not specified"));
    lines.push("Details: " + (data.details || "Not specified"));
    if (selectedPhotoNames.length > 0) {
      lines.push("Photos to attach: " + selectedPhotoNames.join(", "));
    }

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
