(function () {
  "use strict";
  var tools = window.NOCARD_TOOLS || [];

  var countryEl = document.getElementById("country");
  var searchEl = document.getElementById("search");
  var categoryEl = document.getElementById("category");
  var sortEl = document.getElementById("sort");
  var noCardEl = document.getElementById("filter-nocard");
  var noStudentEl = document.getElementById("filter-nostudent");
  var countryOnlyEl = document.getElementById("filter-country");
  var gridEl = document.getElementById("results");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");

  // Broad country list so every visitor can search by their own country.
  var COUNTRIES = [
    "Afghanistan", "Algeria", "Angola", "Argentina", "Armenia", "Australia",
    "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belgium", "Bolivia",
    "Bosnia and Herzegovina", "Brazil", "Bulgaria", "Cambodia", "Cameroon",
    "Canada", "Chile", "China", "Colombia", "Costa Rica", "Croatia",
    "Czechia", "Denmark", "Dominican Republic", "Ecuador", "Egypt",
    "El Salvador", "Ethiopia", "Finland", "France", "Georgia", "Germany",
    "Ghana", "Greece", "Guatemala", "Hungary", "India", "Indonesia", "Iran",
    "Iraq", "Ireland", "Italy", "Ivory Coast", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Lebanon",
    "Libya", "Madagascar", "Malaysia", "Mali", "Mauritania", "Mexico",
    "Mongolia", "Morocco", "Mozambique", "Myanmar", "Nepal", "Netherlands",
    "New Zealand", "Nicaragua", "Niger", "Nigeria", "Norway", "Oman",
    "Pakistan", "Palestine", "Panama", "Paraguay", "Peru", "Philippines",
    "Poland", "Portugal", "Qatar", "Romania", "Russia", "Saudi Arabia",
    "Senegal", "Serbia", "South Africa", "South Korea", "Spain",
    "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria", "Tanzania",
    "Thailand", "Tunisia", "Turkey", "Uganda", "Ukraine",
    "United Arab Emirates", "United Kingdom", "United States", "Uruguay",
    "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
  ];

  var CARD_LABEL = {
    no: ["No card required", "ok"],
    maybe: ["Card may be required", "warn"],
    check: ["Card: check terms", "warn"]
  };
  var STUDENT_LABEL = {
    no: ["No student email", "ok"],
    verification: ["Student verification", "warn"],
    school: ["School email likely required", "warn"]
  };

  // Honest country status derived from the existing conservative fields —
  // no per-country availability is invented or promised:
  //   likely = no card + no student email + generally available worldwide
  //   check  = student verification / school email / country eligibility
  //            must be checked with the provider
  //   card   = otherwise open, but a payment card may be required
  function countryStatus(tool) {
    if (tool.card === "no" && tool.studentEmail === "no" && tool.algeria === "likely") {
      return "likely";
    }
    if (tool.studentEmail !== "no" || tool.algeria === "check") {
      return "check";
    }
    return "card";
  }

  // Must match slugify() in scripts/generate-offer-pages.js.
  function slugify(name) {
    return name.toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function countryBadge(tool, country) {
    var status = countryStatus(tool);
    var label, cls;
    if (status === "likely") {
      label = country ? "Likely works in " + country : "Likely works worldwide";
      cls = "ok";
    } else if (status === "check") {
      label = country
        ? "Check eligibility in " + country
        : "Check eligibility in your country";
      if (tool.card !== "no") label += " · card may be required";
      cls = "warn";
    } else {
      label = "Card may be required — check terms";
      cls = "warn";
    }
    var span = document.createElement("span");
    span.className = "badge " + cls;
    span.textContent = label;
    return span;
  }

  function badge(map, key) {
    var item = map[key] || [key, ""];
    var span = document.createElement("span");
    span.className = "badge " + item[1];
    span.textContent = item[0];
    return span;
  }

  function card(tool, country) {
    var article = document.createElement("article");
    article.className = "card";

    var cat = document.createElement("div");
    cat.className = "cat";
    cat.textContent = tool.category;
    article.appendChild(cat);

    var h = document.createElement("h2");
    var titleLink = document.createElement("a");
    titleLink.className = "card-title";
    titleLink.href = "offers/" + slugify(tool.name) + ".html";
    titleLink.textContent = tool.name;
    h.appendChild(titleLink);
    article.appendChild(h);

    var p = document.createElement("p");
    p.textContent = tool.free;
    article.appendChild(p);

    var badges = document.createElement("div");
    badges.className = "badges";
    badges.appendChild(countryBadge(tool, country));
    badges.appendChild(badge(CARD_LABEL, tool.card));
    badges.appendChild(badge(STUDENT_LABEL, tool.studentEmail));
    article.appendChild(badges);

    var foot = document.createElement("div");
    foot.className = "foot";
    var checked = document.createElement("span");
    checked.className = "checked";
    checked.textContent = "Last checked Dec 2026";
    foot.appendChild(checked);

    var details = document.createElement("a");
    details.className = "details-link";
    details.href = "offers/" + slugify(tool.name) + ".html";
    details.textContent = "Details";
    details.setAttribute("aria-label", "Details for " + tool.name);
    foot.appendChild(details);

    var link = document.createElement("a");
    link.className = "btn";
    link.href = tool.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Official site";
    link.setAttribute("aria-label", "Official site for " + tool.name + " (opens in a new tab)");
    foot.appendChild(link);
    article.appendChild(foot);
    return article;
  }

  function matches(tool, query) {
    if (categoryEl.value !== "all" && tool.category !== categoryEl.value) return false;
    if (noCardEl.checked && tool.card !== "no") return false;
    if (noStudentEl.checked && tool.studentEmail !== "no") return false;
    if (countryOnlyEl.checked && countryEl.value && countryStatus(tool) !== "likely") return false;
    if (!query) return true;
    var haystack = (tool.name + " " + tool.category + " " + tool.free + " " + (tool.tags || "")).toLowerCase();
    return query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  }

  function syncCountryToggle() {
    // "Only likely to work in my country" needs a country first.
    var hasCountry = !!countryEl.value;
    countryOnlyEl.disabled = !hasCountry;
    if (!hasCountry) countryOnlyEl.checked = false;
  }

  function render() {
    var country = countryEl.value;
    var query = searchEl.value.trim().toLowerCase();
    var list = tools.filter(function (tool) { return matches(tool, query); });

    if (sortEl.value === "name") {
      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (sortEl.value === "category") {
      list.sort(function (a, b) {
        return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
      });
    } else if (sortEl.value === "nocard") {
      var rank = { no: 0, maybe: 1, check: 2 };
      list.sort(function (a, b) {
        return (rank[a.card] - rank[b.card]) || a.name.localeCompare(b.name);
      });
    }
    if (country) {
      // Likely-to-work offers first, keeping the chosen sort within each group.
      var statusRank = { likely: 0, check: 1, card: 2 };
      list.sort(function (a, b) {
        return statusRank[countryStatus(a)] - statusRank[countryStatus(b)];
      });
    }

    gridEl.textContent = "";
    list.forEach(function (tool) { gridEl.appendChild(card(tool, country)); });
    emptyEl.hidden = list.length !== 0;

    var text = list.length === tools.length
      ? "Showing all " + tools.length + " free offers"
      : "Showing " + list.length + " of " + tools.length + " free offers";
    if (country) {
      var likelyCount = list.filter(function (tool) {
        return countryStatus(tool) === "likely";
      }).length;
      text += " · " + likelyCount + " likely to work in " + country;
    }
    countEl.textContent = text;
  }

  // Build the country dropdown.
  COUNTRIES.forEach(function (name) {
    var option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    countryEl.appendChild(option);
  });

  // Restore the visitor's saved country (device-only, no cookies/analytics).
  try {
    var saved = window.localStorage.getItem("nocard-country");
    if (saved && COUNTRIES.indexOf(saved) !== -1) countryEl.value = saved;
  } catch (e) { /* localStorage unavailable: ignore */ }
  syncCountryToggle();

  countryEl.addEventListener("change", function () {
    try {
      if (countryEl.value) {
        window.localStorage.setItem("nocard-country", countryEl.value);
      } else {
        window.localStorage.removeItem("nocard-country");
      }
    } catch (e) { /* ignore */ }
    syncCountryToggle();
    render();
  });

  // Build the category dropdown from the data so it never drifts out of sync.
  var categories = [];
  tools.forEach(function (tool) {
    if (categories.indexOf(tool.category) === -1) categories.push(tool.category);
  });
  categories.sort();
  categories.forEach(function (name) {
    var option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categoryEl.appendChild(option);
  });

  // Deep links from offer/guide pages: ?category=...&country=...&q=...
  try {
    var params = new URLSearchParams(window.location.search);
    var paramCategory = params.get("category");
    if (paramCategory && categories.indexOf(paramCategory) !== -1) {
      categoryEl.value = paramCategory;
    }
    var paramCountry = params.get("country");
    if (paramCountry && COUNTRIES.indexOf(paramCountry) !== -1) {
      countryEl.value = paramCountry;
      syncCountryToggle();
    }
    var paramQuery = params.get("q");
    if (paramQuery) searchEl.value = paramQuery;
  } catch (e) { /* URLSearchParams unavailable: ignore */ }

  [searchEl, categoryEl, sortEl, noCardEl, noStudentEl, countryOnlyEl].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  render();
})();
