// Created: 2026-12-19T15:06:16Z
// File: js/app.js | Version 1.0.0
// Version history:
//   1.0.0  2026-12-19T15:06:16Z  Add, update, delete and filter price tiles; save to localStorage
//
// Plain JavaScript, no build step, so GitHub Pages can serve it as-is.

(function () {
  'use strict';

  // Key under which items are stored in this browser.
  const STORAGE_KEY = 'priceTracker.items.v1';

  // Example items shown the first time the page is opened.
  const SAMPLE_ITEMS = [
    { id: 's1', name: 'Coffee beans 1 kg', store: 'Grocer', price: 18.99, target: 15.0 },
    { id: 's2', name: 'Wireless earbuds', store: 'Electronics', price: 49.0, target: 55.0 },
    { id: 's3', name: 'Running shoes', store: 'Sports', price: 89.5, target: 70.0 }
  ];

  // Page elements.
  const form = document.getElementById('add-form');
  const tilesEl = document.getElementById('tiles');
  const emptyEl = document.getElementById('empty');
  const filterButtons = document.querySelectorAll('.filters button');

  // Currency formatting follows the visitor's locale.
  const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' });

  let currentFilter = 'all';
  let items = load();

  // Read saved items; fall back to the samples if none or unreadable.
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : SAMPLE_ITEMS.slice();
    } catch (e) {
      return SAMPLE_ITEMS.slice();
    }
  }

  // Save items; ignore errors (e.g. private browsing with storage disabled).
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* not saved */ }
  }

  // True when the current price is at or below the target.
  function isDeal(item) {
    return item.price <= item.target;
  }

  // Build one tile. textContent is used throughout, so user text is never parsed as HTML.
  function makeTile(item) {
    const tile = document.createElement('article');
    tile.className = 'tile' + (isDeal(item) ? ' deal' : '');

    const h2 = document.createElement('h2');
    h2.textContent = item.name;

    const store = document.createElement('p');
    store.className = 'store';
    store.textContent = item.store || '—';

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = money.format(item.price);

    const target = document.createElement('p');
    target.className = 'target';
    target.textContent = 'Target ' + money.format(item.target);

    const status = document.createElement('p');
    status.className = 'status';
    const diff = Math.abs(item.price - item.target);
    status.textContent = isDeal(item)
      ? 'Deal: ' + money.format(diff) + ' under target'
      : money.format(diff) + ' above target';

    // Update-price and delete buttons.
    const actions = document.createElement('div');
    actions.className = 'actions';

    const updateBtn = document.createElement('button');
    updateBtn.type = 'button';
    updateBtn.textContent = 'Update price';
    updateBtn.addEventListener('click', function () {
      const answer = prompt('New price for ' + item.name, item.price);
      if (answer === null) return;
      const value = parseFloat(answer);
      if (!Number.isFinite(value) || value < 0) return;
      item.price = value;
      save();
      render();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () {
      items = items.filter(function (i) { return i.id !== item.id; });
      save();
      render();
    });

    actions.append(updateBtn, deleteBtn);
    tile.append(h2, store, price, target, status, actions);
    return tile;
  }

  // Redraw every tile that matches the current filter.
  function render() {
    const visible = items.filter(function (item) {
      if (currentFilter === 'deal') return isDeal(item);
      if (currentFilter === 'wait') return !isDeal(item);
      return true;
    });
    tilesEl.replaceChildren.apply(tilesEl, visible.map(makeTile));
    emptyEl.hidden = visible.length > 0;
  }

  // Add a new item from the form.
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const data = new FormData(form);
    const price = parseFloat(data.get('price'));
    const target = parseFloat(data.get('target'));
    if (!Number.isFinite(price) || !Number.isFinite(target)) return;
    items.push({
      id: String(Date.now()),
      name: String(data.get('name')).trim(),
      store: String(data.get('store')).trim(),
      price: price,
      target: target
    });
    save();
    form.reset();
    render();
  });

  // Switch filter and highlight the active button.
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach(function (b) { b.classList.toggle('active', b === btn); });
      render();
    });
  });

  render();
})();
// End of file: 2026-12-19T15:06:16Z
