"use strict";

const STORAGE_KEY = "ueni-december-2026-opened";
const CHRISTMAS_DAY = 25;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const themes = [
  ["cream", "holly"], ["blue", "snow"], ["red", "stripe"], ["cream", "sprig"],
  ["blue", "star"], ["green", "star"], ["cream", "berry"], ["green", "sprig"],
  ["cream", "holly"], ["green", "plaid"], ["cream", "pine"], ["red", "sprig"],
  ["blue", "snow"], ["green", "berry"], ["cream", "snow"], ["green", "pine"],
  ["cream", "berry"], ["blue", "star"], ["cream", "sprig"], ["red", "plaid"],
  ["cream", "pine"], ["green", "star"], ["cream", "holly"], ["blue", "stripe"],
  ["red", "star"], ["cream", "sprig"], ["blue", "snow"], ["cream", "berry"],
  ["cream", "pine"], ["blue", "star"], ["green", "sprig"]
];

const byId = (id) => document.getElementById(id);
const grid = byId("gift-grid");
const dialog = byId("gift-dialog");
const closeButton = byId("close-dialog");
const art = byId("reveal-art");
const details = byId("gift-details");
const actions = byId("dialog-actions");
const replay = byId("replay");
const status = byId("reveal-status");
const cells = new Map();
let opened = loadProgress();
let currentGift = null;
let returnFocus = null;
let revealTimer = null;

function loadProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(value) ? value.filter((day) =>
      Number.isInteger(day) && day >= 1 && day <= GIFTS.length
    ) : []);
  } catch {
    return new Set();
  }
}

function markOpened(day) {
  if (opened.has(day)) return;
  opened.add(day);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  } catch {
    // The calendar still tracks progress for the current page.
  }
  updateCell(day);
}

function updateCell(day) {
  const button = cells.get(day);
  const isOpened = opened.has(day);
  button.classList.toggle("is-opened", isOpened);
  button.setAttribute("aria-label", [
    "December " + day,
    day === CHRISTMAS_DAY ? "Christmas gift" : "",
    isOpened ? "opened" : "unopened"
  ].filter(Boolean).join(", "));
}

function createGift(gift) {
  const [theme, pattern] = themes[gift.day - 1];
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gift-button theme-" + theme + " pattern-" + pattern;
  button.dataset.day = gift.day;
  button.setAttribute("aria-haspopup", "dialog");

  const wrapping = document.createElement("span");
  wrapping.className = "wrapping";
  wrapping.setAttribute("aria-hidden", "true");
  wrapping.innerHTML = '<span class="paper"></span><span class="bow"></span>' +
    '<span class="gift-number"></span><span class="opened-mark">✓</span>';
  wrapping.querySelector(".gift-number").textContent = gift.day;

  if (gift.day === CHRISTMAS_DAY) {
    button.classList.add("christmas-gift");
    const star = document.createElement("span");
    star.className = "christmas-star";
    star.textContent = "✦";
    wrapping.append(star);
  }

  button.append(wrapping);
  button.addEventListener("click", () => openGift(gift, button));
  item.append(button);
  cells.set(gift.day, button);
  updateCell(gift.day);
  return item;
}

function showContent() {
  if (!currentGift || !dialog.open) return;
  clearTimeout(revealTimer);
  revealTimer = null;
  dialog.classList.remove("is-revealing");
  dialog.classList.add("is-revealed");
  details.hidden = false;
  actions.hidden = false;
  replay.hidden = currentGift.day !== CHRISTMAS_DAY || motion.matches;
  markOpened(currentGift.day);
  status.textContent = "Gift revealed. " + currentGift.title;
}

function playReveal() {
  if (!currentGift || motion.matches) {
    showContent();
    return;
  }
  const duration = currentGift.day === CHRISTMAS_DAY ? 1500 : 1000;
  const fromReplay = dialog.classList.contains("is-revealed");
  if (fromReplay) closeButton.focus();
  dialog.classList.remove("is-revealed");
  dialog.classList.add("is-revealing");
  dialog.style.setProperty("--opening-time", duration + "ms");
  details.hidden = true;
  actions.hidden = true;
  status.textContent = "Opening gift.";
  revealTimer = setTimeout(showContent, duration);
}

function openGift(gift, button) {
  if (dialog.open) return;
  currentGift = gift;
  returnFocus = button;

  const [theme, pattern] = themes[gift.day - 1];
  art.className = "reveal-art theme-" + theme + " pattern-" + pattern;
  dialog.classList.toggle("christmas-reveal", gift.day === CHRISTMAS_DAY);
  dialog.classList.remove("is-revealing", "is-revealed");
  details.hidden = true;
  actions.hidden = true;
  status.textContent = "";
  byId("dialog-day").textContent = "December " + gift.day;
  byId("gift-title").textContent = gift.title;
  byId("gift-tool").textContent = gift.tool;
  byId("gift-instructions").textContent = gift.instructions;
  byId("gift-benefit").textContent = gift.benefit;
  byId("gift-access").textContent = gift.access;
  byId("gift-link").href = gift.url;
  byId("gift-action-label").textContent = gift.action;
  details.scrollTop = 0;
  dialog.showModal();
  closeButton.focus({ preventScroll: true });
  if (opened.has(gift.day) || motion.matches) showContent();
  else playReveal();
}

function closeGift() {
  clearTimeout(revealTimer);
  revealTimer = null;
  dialog.close();
  currentGift = null;
  returnFocus?.focus({ preventScroll: true });
  returnFocus = null;
}

closeButton.addEventListener("click", closeGift);
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeGift();
});
replay.addEventListener("click", playReveal);
motion.addEventListener("change", () => {
  if (!dialog.open || !currentGift) return;
  if (motion.matches && revealTimer !== null) showContent();
  replay.hidden = currentGift.day !== CHRISTMAS_DAY || motion.matches;
});
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  opened = loadProgress();
  for (const day of cells.keys()) updateCell(day);
});

grid.append(...GIFTS.map(createGift));
