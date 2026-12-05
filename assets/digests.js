(function () {
  "use strict";

  var COL = { num: 0, date: 1, title: 2, tags: 3, rating: 4, summary: 5 };
  var READ_KEY = "ku-read-v1";

  var controls = document.getElementById("controls");
  var empty = document.getElementById("empty-state");
  var tables = Array.prototype.slice.call(document.querySelectorAll(".digest-list table"));
  if (!controls || !tables.length) return;

  // move the index intro paragraph up into the hero
  var lede = document.querySelector(".digest-list > p:first-child");
  var hero = document.querySelector(".hero");
  if (lede && hero) { lede.className = "hero__lede"; hero.appendChild(lede); }

  // ---- data ---------------------------------------------------------------
  var meta = {};
  try { meta = JSON.parse(document.getElementById("digest-meta").textContent) || {}; } catch (e) {}

  var readSet = {};
  try { readSet = JSON.parse(localStorage.getItem(READ_KEY)) || {}; } catch (e) {}
  function saveRead() { try { localStorage.setItem(READ_KEY, JSON.stringify(readSet)); } catch (e) {} }

  function keyFromHref(href) {
    var last = (href || "").split("#")[0].split("?")[0].split("/").pop() || "";
    return decodeURIComponent(last).replace(/\.(md|html)$/, "");
  }

  var items = [];
  tables.forEach(function (table) {
    table.classList.add("digest-table");
    var heading = table.previousElementSibling;
    while (heading && heading.tagName !== "H3") heading = heading.previousElementSibling;
    if (heading) heading.classList.add("day-heading");

    Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (row) {
      var c = row.cells;
      if (c.length < 6) return;
      var link = c[COL.title].querySelector("a");
      var key = keyFromHref(link && link.getAttribute("href"));
      var tags = c[COL.tags].textContent.split(",").map(function (t) { return t.trim(); }).filter(Boolean);
      var starsText = c[COL.rating].textContent;
      var rating = (starsText.match(/★/g) || []).length;
      var m = meta[key];
      var must = m ? !!m.m : rating >= 4;

      var item = {
        row: row, table: table, key: key, tags: tags, rating: rating, must: must,
        ai: tags.indexOf("ai") !== -1,
        text: (c[COL.title].textContent + " " + c[COL.summary].textContent + " " + tags.join(" ")).toLowerCase()
      };
      item.master = item.ai && item.must;
      items.push(item);

      // tag cell -> pills
      c[COL.tags].innerHTML = "";
      tags.forEach(function (t) {
        var s = document.createElement("span");
        s.className = "tag";
        s.textContent = t;
        c[COL.tags].appendChild(s);
      });

      // rating cell -> styled stars
      c[COL.rating].innerHTML = "";
      c[COL.rating].setAttribute("aria-label", "Rated " + rating + " out of 5");
      var stars = document.createElement("span");
      stars.className = "stars";
      for (var i = 1; i <= 5; i++) {
        var st = document.createElement("span");
        st.textContent = "★";
        if (i > rating) st.className = "stars__off";
        stars.appendChild(st);
      }
      c[COL.rating].appendChild(stars);

      // badges next to title
      if (must) {
        var b = document.createElement("span");
        b.className = "badge badge--must";
        b.textContent = "Read in full";
        c[COL.title].appendChild(b);
      }

      // read toggle
      var td = document.createElement("td");
      td.className = "cell-read";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "read-toggle";
      btn.addEventListener("click", function () {
        if (readSet[key]) delete readSet[key]; else readSet[key] = 1;
        saveRead();
        paintRead(item);
        apply(false);
      });
      td.appendChild(btn);
      row.appendChild(td);
      item.readBtn = btn;
      paintRead(item);
    });
  });

  function paintRead(item) {
    var isRead = !!readSet[item.key];
    item.row.classList.toggle("is-read", isRead);
    item.readBtn.setAttribute("aria-pressed", isRead ? "true" : "false");
    item.readBtn.textContent = isRead ? "✓ Read" : "Mark as read";
  }

  // ---- state --------------------------------------------------------------
  var VIEWS = [
    { id: "all", label: "All digests" },
    { id: "ai-master", label: "AI Master path" },
    { id: "must", label: "Read in full" }
  ];
  var state = { view: "all", tags: [], min: 0, q: "", hideRead: false };

  (function readUrl() {
    var p = new URLSearchParams(location.search);
    if (VIEWS.some(function (v) { return v.id === p.get("view"); })) state.view = p.get("view");
    if (p.get("tags")) state.tags = p.get("tags").split(",").filter(Boolean);
    state.min = Math.max(0, Math.min(5, parseInt(p.get("min"), 10) || 0));
    state.q = p.get("q") || "";
    state.hideRead = p.get("unread") === "1";
  })();

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.view !== "all") p.set("view", state.view);
    if (state.tags.length) p.set("tags", state.tags.join(","));
    if (state.min) p.set("min", state.min);
    if (state.q) p.set("q", state.q);
    if (state.hideRead) p.set("unread", "1");
    var qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  // ---- controls UI --------------------------------------------------------
  var allTags = {};
  items.forEach(function (it) { it.tags.forEach(function (t) { allTags[t] = (allTags[t] || 0) + 1; }); });
  var tagNames = Object.keys(allTags).sort(function (a, b) { return allTags[b] - allTags[a] || a.localeCompare(b); });
  var masterTotal = items.filter(function (i) { return i.master; }).length;

  controls.innerHTML =
    '<div class="views" role="group" aria-label="View"></div>' +
    '<div class="master-intro" hidden>' +
      '<p><strong>The AI Master path</strong> collects every AI digest whose verdict is “read in full” ' +
      '(or 4★+ where there is no verdict). Work through them and tick each one off.</p>' +
      '<div class="progress"><div class="progress__bar"><span></span></div><span class="progress__label"></span></div>' +
    '</div>' +
    '<div class="filters-row">' +
      '<label class="search"><span class="sr-only">Search</span>' +
        '<input type="search" placeholder="Search titles and summaries…" autocomplete="off"></label>' +
      '<label class="select"><span class="sr-only">Minimum rating</span><select>' +
        '<option value="0">Any rating</option><option value="3">★★★ and up</option>' +
        '<option value="4">★★★★ and up</option><option value="5">★★★★★ only</option></select></label>' +
      '<label class="check"><input type="checkbox"> Hide read</label>' +
    '</div>' +
    '<div class="tag-filters" role="group" aria-label="Tags"></div>' +
    '<div class="status"><span class="status__count" aria-live="polite"></span>' +
      '<button type="button" class="link-btn reset">Clear filters</button></div>';
  controls.hidden = false;

  var viewsEl = controls.querySelector(".views");
  var viewBtns = VIEWS.map(function (v) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "view-btn" + (v.id === "ai-master" ? " view-btn--master" : "");
    b.textContent = v.label;
    b.addEventListener("click", function () { state.view = v.id; apply(true); });
    viewsEl.appendChild(b);
    return { id: v.id, el: b };
  });

  var tagsEl = controls.querySelector(".tag-filters");
  var tagBtns = tagNames.map(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.innerHTML = '<span></span><small></small>';
    b.firstChild.textContent = t;
    b.lastChild.textContent = allTags[t];
    b.addEventListener("click", function () {
      var i = state.tags.indexOf(t);
      if (i === -1) state.tags.push(t); else state.tags.splice(i, 1);
      apply(true);
    });
    tagsEl.appendChild(b);
    return { tag: t, el: b };
  });

  var search = controls.querySelector("input[type=search]");
  var select = controls.querySelector("select");
  var hideRead = controls.querySelector(".check input");
  var countEl = controls.querySelector(".status__count");
  var resetBtn = controls.querySelector(".reset");
  var intro = controls.querySelector(".master-intro");
  var barFill = controls.querySelector(".progress__bar span");
  var barLabel = controls.querySelector(".progress__label");

  search.value = state.q;
  select.value = String(state.min);
  hideRead.checked = state.hideRead;

  var t;
  search.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = search.value.trim(); apply(true); }, 120);
  });
  select.addEventListener("change", function () { state.min = +select.value; apply(true); });
  hideRead.addEventListener("change", function () { state.hideRead = hideRead.checked; apply(true); });
  resetBtn.addEventListener("click", function () {
    state.tags = []; state.min = 0; state.q = ""; state.hideRead = false;
    search.value = ""; select.value = "0"; hideRead.checked = false;
    apply(true);
  });

  // ---- filtering ----------------------------------------------------------
  function matches(it) {
    if (state.view === "ai-master" && !it.master) return false;
    if (state.view === "must" && !it.must) return false;
    for (var i = 0; i < state.tags.length; i++) if (it.tags.indexOf(state.tags[i]) === -1) return false;
    if (it.rating < state.min) return false;
    if (state.hideRead && readSet[it.key]) return false;
    if (state.q) {
      var words = state.q.toLowerCase().split(/\s+/);
      for (var j = 0; j < words.length; j++) if (it.text.indexOf(words[j]) === -1) return false;
    }
    return true;
  }

  function apply(updateUrl) {
    var shown = 0;
    items.forEach(function (it) {
      var ok = matches(it);
      it.row.hidden = !ok;
      if (ok) shown++;
    });
    tables.forEach(function (table) {
      var any = Array.prototype.some.call(table.querySelectorAll("tbody tr"), function (r) { return !r.hidden; });
      table.hidden = !any;
      var h = table.previousElementSibling;
      while (h && h.tagName !== "H3") h = h.previousElementSibling;
      if (h) h.hidden = !any;
    });

    viewBtns.forEach(function (v) { v.el.setAttribute("aria-pressed", v.id === state.view ? "true" : "false"); });
    tagBtns.forEach(function (b) { b.el.setAttribute("aria-pressed", state.tags.indexOf(b.tag) !== -1 ? "true" : "false"); });

    var master = state.view === "ai-master";
    intro.hidden = !master;
    document.body.classList.toggle("view-master", master);
    if (master) {
      var done = items.filter(function (i) { return i.master && readSet[i.key]; }).length;
      var pct = masterTotal ? Math.round((done / masterTotal) * 100) : 0;
      barFill.style.width = pct + "%";
      barLabel.textContent = done + " of " + masterTotal + " read · " + pct + "%";
    }

    var filtered = state.tags.length || state.min || state.q || state.hideRead;
    countEl.textContent = "Showing " + shown + " of " + items.length + " digests";
    resetBtn.hidden = !filtered;
    empty.hidden = shown !== 0;
    if (updateUrl) writeUrl();
  }

  apply(false);
})();
