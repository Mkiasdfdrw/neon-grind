/* NEON GRIND — canonical copy. Single data source for reuse.
   Loaded with defer. Does not render the menu (authored statically in index.html).
   Only fills elements that are empty; never overwrites existing text. */
(function () {
  "use strict";

  var menu = [
    {
      category: "Espresso",
      items: [
        { name: "Espresso", price: "£2.60", note: "Double, 18g in, 36g out." },
        { name: "Macchiato", price: "£2.90", note: "Espresso, a spoon of foam." },
        { name: "Flat white", price: "£3.60", note: "Six ounces, whole milk or oat." },
        { name: "Cortado", price: "£3.40", note: "Equal parts coffee and milk." }
      ]
    },
    {
      category: "Filter",
      items: [
        { name: "Batch brew", price: "£3.20", note: "Rotating single origin, brewed every forty minutes." },
        { name: "V60", price: "£4.20", note: "Ground to order. Ask what is open." },
        { name: "Long black", price: "£3.10", note: "Double espresso, hot water." }
      ]
    },
    {
      category: "Cold",
      items: [
        { name: "Cold brew", price: "£4.20", note: "Eighteen hours, served over one big cube." },
        { name: "Espresso tonic", price: "£4.80", note: "Double, tonic, orange peel." },
        { name: "Iced flat white", price: "£4.10", note: "Six ounces over ice." }
      ]
    },
    {
      category: "Signature",
      items: [
        { name: "The 2AM", price: "£5.40", note: "Double espresso, burnt honey, smoked salt, cold milk.", signature: true },
        { name: "Burnt honey latte", price: "£4.90", note: "The same honey, more milk, no salt." }
      ]
    },
    {
      category: "Counter",
      items: [
        { name: "Butter croissant", price: "£3.80", note: "Baked at five, again at eleven." },
        { name: "Cheese toastie", price: "£7.20", note: "Comté, mustard, sourdough. Pressed to order." }
      ]
    }
  ];

  var i, g, j;
  for (i = 0; i < menu.length; i++) {
    g = menu[i];
    for (j = 0; j < g.items.length; j++) {
      Object.freeze(g.items[j]);
    }
    Object.freeze(g.items);
    Object.freeze(g);
  }
  Object.freeze(menu);

  var content = {
    brand: "Neon Grind",
    tagline: "Coffee until two.",
    address: "Great Eastern Street, Shoreditch, London",
    hours: "Daily, 07:00–02:00. Last espresso 01:45.",
    email: "hello@neongrind.example",
    menu: menu
  };

  Object.freeze(content);
  window.NEON_GRIND = content;

  function isEmpty(el) {
    return !el.textContent || !el.textContent.trim();
  }

  function fill() {
    var nodes = document.querySelectorAll("[data-brand]");
    var k;
    for (k = 0; k < nodes.length; k++) {
      nodes[k].textContent = content.brand;
    }

    nodes = document.querySelectorAll("[data-email]");
    for (k = 0; k < nodes.length; k++) {
      nodes[k].setAttribute("href", "mailto:" + content.email);
      if (isEmpty(nodes[k])) {
        nodes[k].textContent = content.email;
      }
    }

    nodes = document.querySelectorAll("[data-year]");
    for (k = 0; k < nodes.length; k++) {
      if (isEmpty(nodes[k])) {
        nodes[k].textContent = String(new Date().getFullYear());
      }
    }
  }

  document.addEventListener("DOMContentLoaded", fill);
})();
