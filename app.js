(function () {
  "use strict";
  var tools = window.NOCARD_TOOLS || [];

  var searchEl = document.getElementById("search");
  var categoryEl = document.getElementById("category");
  var sortEl = document.getElementById("sort");
  var noCardEl = document.getElementById("filter-nocard");
  var noStudentEl = document.getElementById("filter-nostudent");
  var algeriaEl = document.getElementById("filter-algeria");
  var gridEl = document.getElementById("results");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");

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
  var ALGERIA_LABEL = {
    likely: ["Likely works in Algeria", "ok"],
    check: ["Algeria: check eligibility", "warn"]
  };

  function badge(map, key) {
    var item = map[key] || [key, ""];
    var span = document.createElement("span");
    span.className = "badge " + item[1];
    span.textContent = item[0];
    return span;
  }

  function card(tool) {
    var article = document.createElement("article");
    article.className = "card";

    var cat = document.createElement("div");
    cat.className = "cat";
    cat.textContent = tool.category;
    article.appendChild(cat);

    var h = document.createElement("h2");
    h.textContent = tool.name;
    article.appendChild(h);

    var p = document.createElement("p");
    p.textContent = tool.free;
    article.appendChild(p);

    var badges = document.createElement("div");
    badges.className = "badges";
    badges.appendChild(badge(CARD_LABEL, tool.card));
    badges.appendChild(badge(STUDENT_LABEL, tool.studentEmail));
    badges.appendChild(badge(ALGERIA_LABEL, tool.algeria));
    article.appendChild(badges);

    var foot = document.createElement("div");
    foot.className = "foot";
    var checked = document.createElement("span");
    checked.className = "checked";
    checked.textContent = "Last checked Dec 2026";
    foot.appendChild(checked);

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
    if (algeriaEl.checked && tool.algeria !== "likely") return false;
    if (!query) return true;
    var haystack = (tool.name + " " + tool.category + " " + tool.free + " " + (tool.tags || "")).toLowerCase();
    return query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  }

  function render() {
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

    gridEl.textContent = "";
    list.forEach(function (tool) { gridEl.appendChild(card(tool)); });
    emptyEl.hidden = list.length !== 0;
    countEl.textContent = list.length === tools.length
      ? "Showing all " + tools.length + " free offers"
      : "Showing " + list.length + " of " + tools.length + " free offers";
  }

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

  [searchEl, categoryEl, sortEl, noCardEl, noStudentEl, algeriaEl].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  render();
})();
