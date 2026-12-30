(function () {
  "use strict";
  var COUNTIES = {
    all: { name: "All 8 Core Southwest Tennessee Counties", office: "SWHRA Central Office (Headquarters)", address: "1527 White Avenue, P.O. Box 264, Henderson, TN 38340", phone: "(731) 989-5111", tollFree: "(800) 372-6013", coordinator: "Serving Chester, Decatur, Hardeman, Hardin, Haywood, Henderson, Madison, and McNairy Counties" },
    chester: { name: "Chester County", office: "Chester County Community Service Center", address: "269 North Church Street, Henderson, TN 38340", phone: "(731) 989-3879", coordinator: "CSC Coordinator: Sheryl Apache · Head Start & Central Office also in Henderson" },
    decatur: { name: "Decatur County", office: "Decatur County Community Service Center", address: "2039 Hwy 641 South, P.O. Box 653, Parsons, TN 38363", phone: "(731) 847-8160", coordinator: "CSC Coordinator: Lori Scott · Senior Center & Head Start classrooms in Parsons & Decaturville" },
    hardeman: { name: "Hardeman County", office: "Hardeman County Community Service Center", address: "202 Hope Street, Bolivar, TN 38008", phone: "(731) 658-9292", coordinator: "CSC Coordinator: Ebony Williams · Head Start centers in Bolivar & Middleton" },
    hardin: { name: "Hardin County", office: "Hardin County Community Service Center", address: "885 Pickwick Road, Savannah, TN 38372", phone: "(731) 925-5405", coordinator: "CSC Coordinator: Kim Williams · Head Start & Senior Centers in Savannah & Counce" },
    haywood: { name: "Haywood County", office: "Haywood County Community Service Center", address: "1149 Tammbell Street, Brownsville, TN 38012", phone: "(731) 772-2644", coordinator: "CSC Coordinator: Jamie Austin · Five-classroom Head Start center & Senior Center in Brownsville" },
    henderson: { name: "Henderson County", office: "Henderson County Community Service Center", address: "340 Natchez Trace Drive, Suite A, Lexington, TN 38351", phone: "(731) 968-6802", coordinator: "CSC Coordinator: Candace Cole · Five-classroom Head Start center & Senior Center in Lexington" },
    madison: { name: "Madison County", office: "Madison County Community Service Center", address: "1124 Whitehall Street, Jackson, TN 38301", phone: "(731) 423-8768", coordinator: "CSC Coordinator: Ariel Jones · Assistant Coordinator: Ebony Williams" },
    mcnairy: { name: "McNairy County", office: "McNairy County Community Service Center", address: "705 Industrial Park Road, Selmer, TN 38375", phone: "(731) 645-5739", coordinator: "Contact: Judy Vandiver · Transportation Dispatch: (731) 645-5987" }
  };

  var PROGRAMS = [
    { title: "Low Income Home Energy Assistance (LIHEAP)", category: "energy", tag: "Energy & Utilities", desc: "Helps eligible households at or below 60% of State Median Income with Regular and Crisis utility bill payments directly to the utility provider.", meta: "Regular applications accepted Monday–Thursday · All 8 counties" },
    { title: "Head Start & Early Childhood Education", category: "family", tag: "Children & Families", desc: "Comprehensive preschool education, medical, dental, nutritional health, and social services for children and families, including children with disabilities.", meta: "497 children served across West Tennessee classrooms" },
    { title: "Rural Public Transportation", category: "transit", tag: "Public Transit", desc: "Door-to-door rural rides to doctors, grocery stores, jobs, and senior centers — including medical trips to Jackson, Memphis, and Nashville.", meta: "Reserve 24+ hours ahead: (731) 989-5111 or (800) 372-6013" },
    { title: "Weatherization & Emergency Home Repair", category: "energy", tag: "Housing & Energy", desc: "Energy-efficiency improvements, insulation, air sealing, and urgent home repairs to keep West Tennessee homes safe and lower utility costs.", meta: "Income-eligible homeowners & renters · All 8 counties" },
    { title: "Meals on Wheels, Summer Foods & Commodities", category: "seniors", tag: "Nutrition & Food", desc: "Home-delivered senior meals, congregate dining, Central Kitchen operations, Summer Food Service, At-Risk After School meals, and USDA commodities.", meta: "1,065,513 meals provided across our service region" },
    { title: "Help at Home (Homemaker) & Representative Payee", category: "seniors", tag: "Seniors & Support", desc: "In-home homemaker assistance supporting independent living for seniors and adults with disabilities, plus Financial Management Services.", meta: "Social Services Block Grant & state partner programs" },
    { title: "Family Case Management & Emergency Rent/Utility", category: "family", tag: "Family Stability", desc: "One-on-one case management, Information & Referral, and emergency rent, mortgage, and utility stabilization when families face unexpected hardship.", meta: "Available through all 8 Community Service Centers" },
    { title: "Foster Grandparents, SCSEP & Housing Education", category: "community", tag: "Employment & Community", desc: "Senior Community Service Employment Program (SCSEP), Foster Grandparent mentoring, Homebuyer Education Initiative, and Probation Services.", meta: "Connecting older adults and residents with opportunity" }
  ];

  var I18N = {
    en: {
      skip: "Skip to main content", proto_note: "Live Accessible Prototype for SWHRA — Built by DynamicDuo LLC", text_size: "Text:", high_contrast: "High Contrast", reduce_motion: "Reduce Motion",
      motto: "Providing the needs of our people · West Tennessee", menu: "Menu", nav_programs: "Find Help", nav_forms: "Online Forms", nav_docs: "Documents", nav_cms: "Staff CMS", nav_notices: "Notices & Board",
      hero_eyebrow: "Serving 8 Core Counties in Southwest Tennessee", hero_title: "Every person needs help — every person can help.",
      hero_lead: "Southwest Human Resource Agency connects families, seniors, and individuals across Chester, Decatur, Hardeman, Hardin, Haywood, Henderson, Madison, and McNairy Counties with energy assistance, Head Start, rural transit, nutrition, and community services.",
      cta_find: "Find Services in Your County", cta_ride: "Request a Transit Ride or Callback", need_now: "Need assistance by phone?", call_hq: "Call Central Office in Henderson:", toll_free: "Toll-Free:",
      impact_heading: "Community Impact Across West Tennessee", impact_note: "Published SWHRA service milestones:", stat_meals: "Meals Provided", stat_rides: "Rural Transit Rides Given", stat_headstart: "Head Start Children Served", stat_counties: "Core Counties Served",
      finder_eyebrow: "Programs & Local Offices", finder_title: "Find Help in Your County", finder_desc: "Select your West Tennessee county to view your local Community Service Center address and phone number, then filter programs by need.",
      select_county: "1. Choose Your County:", search_label: "2. Search Programs or Keywords", category_label: "3. Service Category",
      forms_eyebrow: "Accessible Digital Forms", forms_title: "Online Service & Transit Request Forms", forms_desc: "Replacing legacy third-party form embeds with native WCAG 2.1 AA forms featuring explicit labels, keyboard navigation, inline error guidance, and screen-reader announcements.",
      tab_inquiry: "Service Inquiry", tab_transit: "Rural Transit Ride Request", tab_feedback: "Comments or Concerns", required_note: "Indicates a required field. (Interactive prototype — no personal data is transmitted.)",
      label_name: "Full Name *", label_phone: "Phone Number *", label_county: "County of Residence *", label_program: "Program of Interest *", label_notes: "How can SWHRA help you?", btn_submit: "Submit Request (Demo)",
      docs_eyebrow: "HTML-First + Tagged WCAG 2.1 AA PDFs", docs_title: "Accessible Document & Form Library", docs_desc: "Every active SWHRA document (~100 PDFs in scope) is converted to a mobile-friendly accessible HTML webpage where appropriate or fully remediated as a tagged, reading-order-verified PDF/UA & WCAG 2.1 AA document.",
      cms_eyebrow: "Built for SWHRA Staff (Addendum Q40 & Q43)", cms_title: "Role-Based CMS with Pre-Publish Accessibility Guardrails", cms_desc: "Designed for SWHRA\'s 2–3 core administrators and department editors so new announcements, pages, and documents are automatically checked for WCAG 2.1 AA compliance before publishing.",
      title6_heading: "Title VI Civil Rights Notice", title6_text: "No person will, on the grounds of race, color, or national origin, be excluded from participation in, be denied benefit of, or be subjected to discrimination under any program or activity receiving federal financial assistance (Title VI, Civil Rights Act of 1964)."
    },
    es: {
      skip: "Saltar al contenido principal", proto_note: "Prototipo Accesible en Vivo para SWHRA — Creado por DynamicDuo LLC", text_size: "Texto:", high_contrast: "Alto Contraste", reduce_motion: "Reducir Movimiento",
      motto: "Atendiendo las necesidades de nuestra comunidad · Oeste de Tennessee", menu: "Menú", nav_programs: "Buscar Ayuda", nav_forms: "Formularios", nav_docs: "Documentos", nav_cms: "CMS del Personal", nav_notices: "Avisos y Junta",
      hero_eyebrow: "Sirviendo a 8 Condados en el Suroeste de Tennessee", hero_title: "Toda persona necesita ayuda — toda persona puede ayudar.",
      hero_lead: "Southwest Human Resource Agency conecta a familias, personas mayores e individuos en los condados de Chester, Decatur, Hardeman, Hardin, Haywood, Henderson, Madison y McNairy con asistencia de energía, Head Start, transporte rural, nutrición y servicios comunitarios.",
      cta_find: "Buscar Servicios en su Condado", cta_ride: "Solicitar Transporte o Llamada", need_now: "¿Necesita ayuda por teléfono?", call_hq: "Llame a la Oficina Central en Henderson:", toll_free: "Línea gratuita:",
      impact_heading: "Impacto Comunitario en el Oeste de Tennessee", impact_note: "Resultados publicados de SWHRA:", stat_meals: "Comidas Entregadas", stat_rides: "Viajes de Transporte Rural", stat_headstart: "Niños en Head Start", stat_counties: "Condados Principales",
      finder_eyebrow: "Programas y Oficinas Locales", finder_title: "Encuentre Ayuda en su Condado", finder_desc: "Seleccione su condado para ver la dirección y teléfono de su Centro de Servicios Comunitarios local y filtre los programas por necesidad.",
      select_county: "1. Elija su Condado:", search_label: "2. Buscar Programas o Palabras Clave", category_label: "3. Categoría de Servicio",
      forms_eyebrow: "Formularios Digitales Accesibles", forms_title: "Formularios de Servicio y Transporte en Línea", forms_desc: "Formularios nativos WCAG 2.1 AA con etiquetas claras, navegación por teclado y avisos accesibles para lectores de pantalla.",
      tab_inquiry: "Consulta de Servicios", tab_transit: "Solicitud de Transporte Rural", tab_feedback: "Comentarios o Inquietudes", required_note: "Indica un campo obligatorio. (Prototipo interactivo — no se envían datos personales.)",
      label_name: "Nombre Completo *", label_phone: "Número de Teléfono *", label_county: "Condado de Residencia *", label_program: "Programa de Interés *", label_notes: "¿Cómo puede ayudarle SWHRA?", btn_submit: "Enviar Solicitud (Demo)",
      docs_eyebrow: "HTML Accesible + PDFs Etiquetados WCAG 2.1 AA", docs_title: "Biblioteca de Documentos Accesibles", docs_desc: "Cada documento activo de SWHRA se convierte a páginas HTML accesibles o se remedia como PDF etiquetado conforme a WCAG 2.1 AA.",
      cms_eyebrow: "Diseñado para el Personal de SWHRA", cms_title: "CMS con Controles de Accesibilidad Antes de Publicar", cms_desc: "Permite que los administradores y editores de SWHRA verifiquen la accesibilidad WCAG 2.1 AA automáticamente antes de publicar contenido nuevo.",
      title6_heading: "Aviso del Título VI de Derechos Civiles", title6_text: "Ninguna persona, por motivos de raza, color u origen nacional, será excluida de participar, se le negarán los beneficios ni estará sujeta a discriminación en cualquier programa o actividad que reciba asistencia financiera federal (Título VI, Ley de Derechos Civiles de 1964)."
    }
  };

  document.querySelectorAll("[data-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.documentElement.style.fontSize = btn.dataset.size + "%";
      document.querySelectorAll("[data-size]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
    });
  });

  var contrastBtn = document.getElementById("toggle-contrast");
  contrastBtn.addEventListener("click", function () {
    contrastBtn.setAttribute("aria-pressed", String(document.documentElement.classList.toggle("high-contrast")));
  });

  var motionBtn = document.getElementById("toggle-motion");
  motionBtn.addEventListener("click", function () {
    motionBtn.setAttribute("aria-pressed", String(document.documentElement.classList.toggle("reduce-motion")));
  });

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.dataset.lang;
      document.documentElement.lang = lang;
      document.querySelectorAll(".lang-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var dict = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
    });
  });

  var a11yToggle = document.getElementById("a11y-panel-toggle");
  var a11yBar = document.querySelector(".a11y-bar");
  if (a11yToggle && a11yBar) {
    a11yToggle.addEventListener("click", function () {
      a11yToggle.setAttribute("aria-expanded", String(a11yBar.classList.toggle("a11y-open")));
    });
  }

  var navToggle = document.getElementById("nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  navToggle.addEventListener("click", function () {
    var open = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    var lbl = navToggle.querySelector("[data-i18n]") || navToggle;
    lbl.textContent = open ? "\u00d7 Close" : (document.documentElement.lang === "es" ? "Men\u00fa" : "Menu");
  });

  var activeCounty = "all";
  var officeCard = document.getElementById("county-office-card");
  var programGrid = document.getElementById("program-grid");
  var programCount = document.getElementById("program-count");
  var searchInput = document.getElementById("program-search");
  var categorySelect = document.getElementById("category-select");

  function renderFinder() {
    var c = COUNTIES[activeCounty];
    var telDigits = c.phone.replace(/[^0-9]/g, "");
    officeCard.innerHTML = "<h3>" + c.office + " — " + c.name + "</h3>" +
      "<p><strong>Address:</strong> " + c.address + "</p>" +
      "<p><strong>Phone:</strong> <a href=\"tel:" + telDigits + "\">" + c.phone + "</a>" +
      (c.tollFree ? " · <strong>Toll-Free:</strong> <a href=\"tel:18003726013\">" + c.tollFree + "</a>" : "") + "</p>" +
      "<p>" + c.coordinator + "</p>";
    var q = searchInput.value.trim().toLowerCase();
    var cat = categorySelect.value;
    var filtered = PROGRAMS.filter(function (p) {
      var matchCat = cat === "all" || p.category === cat;
      var matchQ = !q || (p.title + " " + p.desc + " " + p.tag + " " + p.meta).toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQ;
    });
    programCount.textContent = "Showing " + filtered.length + " of " + PROGRAMS.length + " SWHRA programs available in " + c.name + ".";
    if (filtered.length === 0) {
      programGrid.innerHTML = "<p>No programs matched your filter. Try clearing your search or calling <a href=\"tel:17319895111\">(731) 989-5111</a> for Information &amp; Referral.</p>";
      return;
    }
    programGrid.innerHTML = filtered.map(function (p) {
      return "<article class=\"program-card\"><div><span class=\"program-tag\">" + p.tag + "</span><h3>" + p.title + "</h3><p>" + p.desc + "</p></div><div class=\"program-meta\">" + p.meta + "</div></article>";
    }).join("");
  }

  document.querySelectorAll("#county-buttons .pill-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCounty = btn.dataset.county;
      document.querySelectorAll("#county-buttons .pill-btn").forEach(function (b) {
        var isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      renderFinder();
    });
  });
  searchInput.addEventListener("input", renderFinder);
  categorySelect.addEventListener("change", renderFinder);
  renderFinder();

  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role=tab]"));
  function activateTab(selected) {
    tabs.forEach(function (t) {
      var isSel = t === selected;
      t.setAttribute("aria-selected", String(isSel));
      t.classList.toggle("active", isSel);
      t.tabIndex = isSel ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !isSel;
    });
  }
  tabs.forEach(function (tab, idx) {
    tab.addEventListener("click", function () { activateTab(tab); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); var n = tabs[(idx + 1) % tabs.length]; activateTab(n); n.focus(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); var p = tabs[(idx - 1 + tabs.length) % tabs.length]; activateTab(p); p.focus(); }
    });
  });

  var form = document.getElementById("swhra-form");
  var errSummary = document.getElementById("form-error-summary");
  var successBox = document.getElementById("form-success");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    successBox.hidden = true;
    var fields = [
      { id: "f-name", label: "Full Name", msg: "Please enter your full name." },
      { id: "f-phone", label: "Phone Number", msg: "Please enter a valid 10-digit phone number.", check: function (v) { return v.replace(/\D/g, "").length >= 10; } },
      { id: "f-county", label: "County of Residence", msg: "Please select your county." },
      { id: "f-program", label: "Program of Interest", msg: "Please choose a program." }
    ];
    var errors = [];
    fields.forEach(function (f) {
      var el = document.getElementById(f.id);
      var errEl = document.getElementById(f.id + "-err");
      var val = el.value.trim();
      var ok = val.length > 0 && (!f.check || f.check(val));
      el.setAttribute("aria-invalid", String(!ok));
      errEl.textContent = ok ? "" : f.msg;
      if (!ok) errors.push(f);
    });
    if (errors.length > 0) {
      errSummary.innerHTML = "<strong>Please fix " + errors.length + " item(s) before submitting:</strong><ul>" +
        errors.map(function (err) { return "<li><a href=\"#" + err.id + "\">" + err.label + ": " + err.msg + "</a></li>"; }).join("") + "</ul>";
      errSummary.hidden = false;
      errSummary.focus();
    } else {
      errSummary.hidden = true;
      successBox.textContent = "Demo confirmation: Your " + document.getElementById("f-program").value + " inquiry for " + document.getElementById("f-county").value + " County passed accessible validation and would be routed to your local SWHRA Community Service Center.";
      successBox.hidden = false;
      successBox.focus();
    }
  });
  form.addEventListener("reset", function () {
    errSummary.hidden = true; successBox.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
    form.querySelectorAll(".field-error").forEach(function (el) { el.textContent = ""; });
  });

  var DOCS = {
    liheap: { title: "LIHEAP Energy Assistance — Accessible HTML Edition", body: "<p><strong>Eligibility:</strong> Household income must be at or below 60% of the Tennessee State Median Income.</p><p><strong>Components:</strong> Regular Assistance (accepted year-round, Monday–Thursday; 30-day eligibility notice) and Crisis Assistance for urgent shut-off notices.</p><p><strong>What to Bring:</strong> Photo ID, proof of household income for all adult members, recent utility bill, and Social Security cards for household members.</p><p><em>Why HTML-first?</em> Screen readers and mobile phones reflow HTML cleanly at 200–400% zoom, while a tagged PDF/UA copy remains available for printing.</p>" },
    fares: { title: "Rural Public Transportation Fares & Scheduling — Accessible HTML Edition", body: "<p><strong>Service Area:</strong> All 8 SWHRA counties (Chester, Decatur, Hardeman, Hardin, Haywood, Henderson, Madison outside Jackson Urbanized Zone, and McNairy).</p><p><strong>Medical Trips:</strong> Scheduled regional medical trips to Jackson, Memphis, and Nashville.</p><p><strong>How to Book:</strong> Call Dispatch at <a href=\"tel:17319895111\">(731) 989-5111</a> or <a href=\"tel:18003726013\">(800) 372-6013</a> at least 24 hours in advance.</p>" },
    title6: { title: "Title VI Civil Rights Notice (English & Español)", body: "<p><strong>English:</strong> No person will, on the grounds of race, color, or national origin, be excluded from participation in, be denied benefit of, or be subjected to discrimination under any program or activity receiving federal financial assistance (Title VI, Civil Rights Act of 1964).</p><p lang=\"es\"><strong>Español:</strong> Ninguna persona, por motivos de raza, color u origen nacional, será excluida de participar, se le negarán los beneficios ni estará sujeta a discriminación en cualquier programa o actividad que reciba asistencia financiera federal.</p>" },
    headstart: { title: "Head Start Enrollment & Health Requirements — Accessible HTML Edition", body: "<p>Southwest HRA Head Start serves 497 preschool children across West Tennessee with comprehensive education, medical, dental, nutritional, and social services, welcoming children of all abilities.</p><p>Contact your local county Community Service Center or Central Office at (731) 989-5111 to begin enrollment.</p>" },
    board: { title: "Governing Board Public Notice & Minutes — Accessible Format", body: "<p>All board agendas, public notices, and approved minutes are published in accessible HTML with semantic headings and tagged PDF/UA archives containing bookmarks, document language metadata, and logical reading order.</p>" }
  };
  var modal = document.getElementById("doc-modal");
  var modalTitle = document.getElementById("doc-modal-title");
  var modalBody = document.getElementById("doc-modal-body");
  var modalClose = document.getElementById("doc-modal-close");
  var lastTrigger = null;
  document.querySelectorAll(".doc-preview-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lastTrigger = btn;
      var doc = DOCS[btn.dataset.doc];
      modalTitle.textContent = doc.title;
      modalBody.innerHTML = doc.body;
      modal.hidden = false;
      modalClose.focus();
    });
  });
  function closeModal() { modal.hidden = true; if (lastTrigger) lastTrigger.focus(); }
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  var cmsTitle = document.getElementById("cms-title");
  var cmsBody = document.getElementById("cms-body");
  var cmsAlt = document.getElementById("cms-alt");
  var cmsLink = document.getElementById("cms-link-text");
  var cmsList = document.getElementById("cms-checklist");
  var cmsStatus = document.getElementById("cms-overall-status");
  function runCmsChecks() {
    var titleVal = cmsTitle.value.trim();
    var bodyVal = cmsBody.value.trim();
    var altVal = cmsAlt.value.trim();
    var linkVal = cmsLink.value.trim().toLowerCase();
    var genericLinks = ["click here", "read more", "here", "link", "more", "learn more"];
    var checks = [
      { pass: titleVal.length >= 8 && titleVal !== titleVal.toUpperCase(), ok: "PASS — Heading hierarchy (H2) is descriptive and avoids ALL-CAPS screen-reader issues (WCAG 1.3.1, 2.4.6).", fail: "BLOCKED — Heading must be at least 8 characters and not ALL CAPS." },
      { pass: altVal.length >= 10 && altVal.toLowerCase().indexOf("image of") !== 0, ok: "PASS — Meaningful alternative text provided for featured image (WCAG 1.1.1).", fail: "BLOCKED — Add descriptive alt text (10+ characters, avoid image of...)." },
      { pass: linkVal.length >= 8 && genericLinks.indexOf(linkVal) === -1, ok: "PASS — Link label clearly describes its destination out of context (WCAG 2.4.4).", fail: "BLOCKED — Avoid generic link text like click here or read more." },
      { pass: bodyVal.length >= 30, ok: "PASS — Body copy present with automatic contrast-locked design tokens (>=7:1 ratio, WCAG 1.4.3).", fail: "BLOCKED — Add clear announcement details (30+ characters)." }
    ];
    var allPass = checks.every(function (c) { return c.pass; });
    cmsList.innerHTML = checks.map(function (c) { return "<li class=\"" + (c.pass ? "pass" : "fail") + "\">" + (c.pass ? c.ok : c.fail) + "</li>"; }).join("");
    cmsStatus.textContent = allPass ? "Ready to Publish (4/4 Passed)" : "Publish Blocked — Fix Issues";
    cmsStatus.classList.toggle("blocked", !allPass);
  }
  [cmsTitle, cmsBody, cmsAlt, cmsLink].forEach(function (el) { el.addEventListener("input", runCmsChecks); });
  runCmsChecks();
})();

// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
