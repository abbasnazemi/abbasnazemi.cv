/* Artman Studio — selection cart, menu, Q&A composer.
   Pricing: singles as listed; any 5 designs $14.99, any 10 designs $24.99
   (most expensive designs go into packs first, cheapest remain as singles);
   selecting all 34 caps at the Full Catalogue + Tools price $79.99. */
(function () {
  "use strict";
  var WA = "https://wa.me/989393938385";
  var EMAIL = "artman.freelancer@gmail.com";
  var PACK5 = 14.99, PACK10 = 24.99, FULL_PRICE = 79.99, FULL_COUNT = 34;
  var KEY = "artman-selection-v1";

  function round2(n) { return Math.round(n * 100) / 100; }
  function money(n) { return "$" + n.toFixed(2); }

  /* Pure pricing: items = [{code, price}] -> breakdown object. */
  function priceSelection(items) {
    var sorted = items.slice().sort(function (a, b) { return b.price - a.price; });
    var singlesTotal = round2(sorted.reduce(function (s, i) { return s + i.price; }, 0));
    if (sorted.length >= FULL_COUNT) {
      return { count: sorted.length, singlesTotal: singlesTotal, total: FULL_PRICE,
               packs10: 0, packs5: 0, singles: [], fullCap: true,
               saved: round2(singlesTotal - FULL_PRICE) };
    }
    var rest = sorted.slice(), packs10 = 0, packs5 = 0, total = 0;
    while (rest.length >= 10) {
      var g10 = rest.splice(0, 10);
      total += Math.min(PACK10, g10.reduce(function (s, i) { return s + i.price; }, 0));
      packs10++;
    }
    while (rest.length >= 5) {
      var g5 = rest.splice(0, 5);
      total += Math.min(PACK5, g5.reduce(function (s, i) { return s + i.price; }, 0));
      packs5++;
    }
    total += rest.reduce(function (s, i) { return s + i.price; }, 0);
    total = round2(total);
    return { count: sorted.length, singlesTotal: singlesTotal, total: total,
             packs10: packs10, packs5: packs5, singles: rest, fullCap: false,
             saved: round2(singlesTotal - total) };
  }

  function breakdownText(b) {
    if (b.fullCap) return "Full Catalogue + Tools price applied (all 34 designs + tools pack).";
    var parts = [];
    if (b.packs10) parts.push(b.packs10 + " × 10-pack (" + money(PACK10) + ")");
    if (b.packs5) parts.push(b.packs5 + " × 5-pack (" + money(PACK5) + ")");
    if (b.singles.length) parts.push(b.singles.length + " single" +
      (b.singles.length > 1 ? "s" : "") + " (" +
      b.singles.map(function (i) { return i.code + " " + money(i.price); }).join(", ") + ")");
    var t = parts.join(" + ");
    if (b.saved > 0) t += " — you save " + money(b.saved) +
      " vs. singles (" + money(b.singlesTotal) + ")";
    return t;
  }

  function orderText(items, b) {
    var lines = items.map(function (i) {
      return "- " + i.code + " (" + money(i.price) + ")";
    });
    return "Hello Artman Studio, I would like to order these clay cutter " +
      "STL designs:\n" + lines.join("\n") +
      "\nPricing: " + breakdownText(b) +
      "\nTotal: " + money(b.total) +
      "\nPlease send my written invoice and USDT payment details. " +
      "I understand one licence covers one shop and the STL files may not " +
      "be resold or shared.";
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { priceSelection: priceSelection,
                       breakdownText: breakdownText, orderText: orderText,
                       PACK5: PACK5, PACK10: PACK10, FULL_PRICE: FULL_PRICE };
  }
  if (typeof document === "undefined") return;

  /* ---- selection state (shared across pages via localStorage) ---- */
  var prices = window.ARTMAN_PRICES || {};
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function save(sel) {
    try { localStorage.setItem(KEY, JSON.stringify(sel)); } catch (e) {}
  }
  var selection = load().filter(function (c) { return typeof c === "string"; });

  function items() {
    return selection.map(function (code) {
      return { code: code, price: prices[code] || 0 };
    });
  }

  function render() {
    document.querySelectorAll("[data-add]").forEach(function (btn) {
      var on = selection.indexOf(btn.getAttribute("data-add")) !== -1;
      btn.textContent = on ? "✓ Selected — tap to remove" : "Add to selection";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var card = btn.closest(".design");
      if (card) card.classList.toggle("selected", on);
    });

    var bar = document.getElementById("cart-bar");
    if (bar) {
      var known = items().filter(function (i) { return i.price > 0; });
      if (selection.length && known.length === selection.length) {
        var b = priceSelection(known);
        bar.hidden = false;
        document.getElementById("cart-bar-text").textContent =
          b.count + (b.count === 1 ? " design" : " designs") + " · " + money(b.total);
      } else if (selection.length) {
        bar.hidden = false;
        document.getElementById("cart-bar-text").textContent =
          selection.length + (selection.length === 1 ? " design" : " designs") + " selected";
      } else {
        bar.hidden = true;
      }
    }

    var list = document.getElementById("cart-items");
    if (!list) return;
    var empty = document.getElementById("cart-empty");
    var summary = document.getElementById("cart-summary");
    list.innerHTML = "";
    if (!selection.length) { empty.hidden = false; summary.hidden = true; return; }
    empty.hidden = true; summary.hidden = false;
    items().forEach(function (i) {
      var li = document.createElement("li");
      li.innerHTML = '<img src="images/' + i.code + '.jpg" alt="">' +
        '<span class="grow"><strong>' + i.code + '</strong> · multi-size STL set</span>' +
        "<span>" + money(i.price) + "</span>";
      var rm = document.createElement("button");
      rm.type = "button"; rm.className = "remove-btn"; rm.textContent = "Remove";
      rm.setAttribute("aria-label", "Remove " + i.code);
      rm.addEventListener("click", function () { toggle(i.code); });
      li.appendChild(rm);
      list.appendChild(li);
    });
    var bd = priceSelection(items());
    document.getElementById("cart-breakdown").textContent = breakdownText(bd);
    document.getElementById("cart-total").textContent = money(bd.total);
    var hint = "";
    if (!bd.fullCap && bd.count >= 20)
      hint = "Tip: the Full Catalogue + Tools package (all 34 designs + tools) is " +
             money(FULL_PRICE) + " — see the packages page.";
    else if (!bd.fullCap && bd.count % 10 >= 3 && bd.count % 10 < 5)
      hint = "Tip: adding " + (5 - (bd.count % 10)) + " more design(s) reaches a " +
             "5-pack at " + money(PACK5) + ".";
    else if (!bd.fullCap && bd.count % 10 >= 8)
      hint = "Tip: adding " + (10 - (bd.count % 10)) + " more design(s) reaches a " +
             "10-pack at " + money(PACK10) + ".";
    document.getElementById("cart-hint").textContent = hint;
    var text = orderText(items(), bd);
    document.getElementById("cart-wa").href = WA + "?text=" + encodeURIComponent(text);
    var terms = document.getElementById("cart-terms");
    var ok = terms && terms.checked;
    ["cart-wa", "cart-mail"].forEach(function (id) {
      var a = document.getElementById(id);
      a.style.opacity = ok ? "" : "0.45";
      a.style.pointerEvents = ok ? "" : "none";
      a.setAttribute("aria-disabled", ok ? "false" : "true");
    });
    var gh = document.getElementById("cart-gate-hint");
    if (gh) gh.hidden = !!ok;
    document.getElementById("cart-mail").href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("Cutter order (" + bd.count +
        " designs, " + money(bd.total) + ")") +
      "&body=" + encodeURIComponent(text);
  }

  function toggle(code) {
    var i = selection.indexOf(code);
    if (i === -1) selection.push(code); else selection.splice(i, 1);
    save(selection); render();
  }
  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggle(btn.getAttribute("data-add"));
    });
  });
  var termsBox = document.getElementById("cart-terms");
  if (termsBox) termsBox.addEventListener("change", render);
  var clear = document.getElementById("cart-clear");
  if (clear) clear.addEventListener("click", function () {
    selection = []; save(selection); render();
  });
  render();

  /* ---- mobile menu ---- */
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("site-menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function () {
      menu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  }

  /* ---- Q&A composer ---- */
  var qaText = document.getElementById("qa-text");
  if (qaText) {
    var qaCat = document.getElementById("qa-category");
    var updateQa = function () {
      var msg = "Hello Artman Studio, [" + qaCat.value + "] " +
                (qaText.value.trim() || "I have a question.");
      document.getElementById("qa-wa").href =
        WA + "?text=" + encodeURIComponent(msg);
      document.getElementById("qa-mail").href = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent("Question: " + qaCat.value) +
        "&body=" + encodeURIComponent(msg);
    };
    qaText.addEventListener("input", updateQa);
    qaCat.addEventListener("change", updateQa);
    updateQa();
  }
})();
