"use strict";

const DB_NAME = "shadowvault.db";
const DB_VERSION = 1;
const STORE = "payloads";
const VERIFIER_KEY = "__verifier__";
const EMERGENCY_PASSWORD = "1111";
const PANIC_URL = "https://www.wikipedia.org/";

const languages = {
  en: {
    name: "English",
    authProtocol: "Blind Protocol",
    authTitle: "Unlock ShadowVault",
    masterPassword: "Master password",
    passwordPlaceholder: "Enter passphrase",
    authHint: "First real login creates your vault verifier. Emergency password opens the decoy safe.",
    unlock: "Unlock",
    commandCenter: "Command Center",
    xray: "X-Ray",
    exportVault: "Export",
    importVault: "Import",
    panic: "PANIC",
    xrayStream: "X-Ray Event Stream",
    decoyNotice: "Decoy safe is active. Only harmless seeded items are visible.",
    notes: "Secure Notes",
    gallery: "Ghost Gallery",
    videos: "Video Capsule",
    bookmarks: "Deep Bookmarks",
    addNote: "Add encrypted note",
    noteTitle: "Note title",
    noteBody: "Markdown note",
    saveNote: "Seal Note",
    preview: "Preview",
    noNotes: "No encrypted notes yet.",
    dropImages: "Drop private images here",
    chooseImages: "Choose images",
    dropVideos: "Drop encrypted videos here",
    chooseVideos: "Choose videos",
    alias: "Alias",
    url: "URL",
    addBookmark: "Add bookmark",
    open: "Open",
    delete: "Delete",
    locked: "Invalid password or vault verifier.",
    realMode: "Zero Knowledge",
    fakeMode: "Decoy Safe",
    exported: "Vault export downloaded.",
    imported: "Vault import complete.",
    emptyExport: "Nothing to export yet.",
    decrypting: "Decrypting payloads"
  },
  ru: {
    name: "Русский",
    authProtocol: "Слепой протокол",
    authTitle: "Открыть ShadowVault",
    masterPassword: "Мастер-пароль",
    passwordPlaceholder: "Введите фразу",
    authHint: "Первый вход создает проверку хранилища. Экстренный пароль открывает муляж.",
    unlock: "Открыть",
    commandCenter: "Центр управления",
    xray: "X-Ray",
    exportVault: "Экспорт",
    importVault: "Импорт",
    panic: "ПАНИКА",
    xrayStream: "Поток событий X-Ray",
    decoyNotice: "Активен муляж. Видны только безобидные подготовленные элементы.",
    notes: "Секретные заметки",
    gallery: "Призрачная галерея",
    videos: "Видео-капсула",
    bookmarks: "Глубокие закладки",
    addNote: "Добавить зашифрованную заметку",
    noteTitle: "Заголовок",
    noteBody: "Markdown заметка",
    saveNote: "Запечатать",
    preview: "Просмотр",
    noNotes: "Зашифрованных заметок пока нет.",
    dropImages: "Перетащите личные изображения сюда",
    chooseImages: "Выбрать изображения",
    dropVideos: "Перетащите зашифрованные видео сюда",
    chooseVideos: "Выбрать видео",
    alias: "Псевдоним",
    url: "URL",
    addBookmark: "Добавить",
    open: "Открыть",
    delete: "Удалить",
    locked: "Неверный пароль или проверка хранилища.",
    realMode: "Нулевое знание",
    fakeMode: "Муляж",
    exported: "Экспорт хранилища загружен.",
    imported: "Импорт завершен.",
    emptyExport: "Пока нечего экспортировать.",
    decrypting: "Расшифровка данных"
  },
  uk: {
    name: "Українська",
    authProtocol: "Сліпий протокол",
    authTitle: "Відкрити ShadowVault",
    masterPassword: "Майстер-пароль",
    passwordPlaceholder: "Введіть фразу",
    authHint: "Перший вхід створює перевірку сховища. Екстрений пароль відкриває муляж.",
    unlock: "Відкрити",
    commandCenter: "Командний центр",
    xray: "X-Ray",
    exportVault: "Експорт",
    importVault: "Імпорт",
    panic: "ПАНІКА",
    xrayStream: "Потік подій X-Ray",
    decoyNotice: "Активний муляж. Видно лише безпечні підготовлені елементи.",
    notes: "Захищені нотатки",
    gallery: "Примарна галерея",
    videos: "Відеокапсула",
    bookmarks: "Глибокі закладки",
    addNote: "Додати зашифровану нотатку",
    noteTitle: "Заголовок",
    noteBody: "Markdown нотатка",
    saveNote: "Запечатати",
    preview: "Перегляд",
    noNotes: "Зашифрованих нотаток ще немає.",
    dropImages: "Перетягніть приватні зображення сюди",
    chooseImages: "Вибрати зображення",
    dropVideos: "Перетягніть зашифровані відео сюди",
    chooseVideos: "Вибрати відео",
    alias: "Назва",
    url: "URL",
    addBookmark: "Додати",
    open: "Відкрити",
    delete: "Видалити",
    locked: "Невірний пароль або перевірка сховища.",
    realMode: "Нульове знання",
    fakeMode: "Муляж",
    exported: "Експорт сховища завантажено.",
    imported: "Імпорт завершено.",
    emptyExport: "Поки нічого експортувати.",
    decrypting: "Розшифрування даних"
  },
  de: {
    name: "Deutsch",
    authProtocol: "Blindprotokoll",
    authTitle: "ShadowVault entsperren",
    masterPassword: "Master-Passwort",
    passwordPlaceholder: "Passphrase eingeben",
    authHint: "Der erste echte Login erstellt den Tresor-Pruefer. Das Notfallpasswort oeffnet den Koeder.",
    unlock: "Entsperren",
    commandCenter: "Kommandozentrale",
    xray: "X-Ray",
    exportVault: "Export",
    importVault: "Import",
    panic: "PANIK",
    xrayStream: "X-Ray Ereignisstrom",
    decoyNotice: "Koeder-Tresor aktiv. Nur harmlose Beispieldaten sind sichtbar.",
    notes: "Sichere Notizen",
    gallery: "Ghost-Galerie",
    videos: "Video-Kapsel",
    bookmarks: "Tiefe Lesezeichen",
    addNote: "Verschluesselte Notiz",
    noteTitle: "Titel",
    noteBody: "Markdown-Notiz",
    saveNote: "Versiegeln",
    preview: "Vorschau",
    noNotes: "Noch keine verschluesselten Notizen.",
    dropImages: "Private Bilder hier ablegen",
    chooseImages: "Bilder waehlen",
    dropVideos: "Verschluesselte Videos hier ablegen",
    chooseVideos: "Videos waehlen",
    alias: "Alias",
    url: "URL",
    addBookmark: "Hinzufuegen",
    open: "Oeffnen",
    delete: "Loeschen",
    locked: "Falsches Passwort oder Tresor-Pruefer.",
    realMode: "Zero Knowledge",
    fakeMode: "Koeder",
    exported: "Tresor-Export heruntergeladen.",
    imported: "Import abgeschlossen.",
    emptyExport: "Noch nichts zu exportieren.",
    decrypting: "Payloads werden entschluesselt"
  }
};

const categories = [
  { id: "notes", icon: "file-lock-2", label: "notes" },
  { id: "gallery", icon: "image", label: "gallery" },
  { id: "videos", icon: "clapperboard", label: "videos" },
  { id: "bookmarks", icon: "link", label: "bookmarks" }
];

let db;
let lang = localStorage.getItem("shadowvault.lang") || "en";
let state = {
  unlocked: false,
  fake: false,
  password: "",
  view: "notes",
  xray: false,
  items: []
};

const $ = (selector) => document.querySelector(selector);
const t = (key) => languages[lang][key] || languages.en[key] || key;

document.addEventListener("DOMContentLoaded", async () => {
  setupClock();
  setupParticles();
  setupLanguage();
  bindAuth();
  bindGlobalActions();
  db = await openDb();
  translate();
  refreshIcons();
  logX("[SYS] ShadowVault kernel initialized.");
});

function setupLanguage() {
  const select = $("#languageSelect");
  select.innerHTML = Object.entries(languages)
    .map(([code, info]) => `<option value="${code}">${info.name}</option>`)
    .join("");
  select.value = lang;
  select.addEventListener("change", () => {
    lang = select.value;
    localStorage.setItem("shadowvault.lang", lang);
    translate();
    if (state.unlocked) {
      renderShell();
      renderView();
    }
  });
}

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
}

function setupClock() {
  const clock = $("#cyberClock");
  const tick = () => {
    const now = new Date();
    $("#clockTime").textContent = now.toLocaleTimeString([], { hour12: false });
    $("#clockDate").textContent = now.toLocaleDateString([], {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };
  tick();
  setInterval(tick, 1000);
  clock.addEventListener("click", (event) => {
    if (event.detail === 3) showAuth();
  });
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "s") {
      event.preventDefault();
      showAuth();
    }
  });
}

function setupParticles() {
  const canvas = $("#particleCanvas");
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.00055,
    vy: (Math.random() - 0.5) * 0.00055
  }));

  const resize = () => {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
  };
  resize();
  window.addEventListener("resize", resize);

  const frame = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      const x = p.x * canvas.width;
      const y = p.y * canvas.height;
      ctx.beginPath();
      ctx.fillStyle = index % 3 === 0 ? "rgba(34,211,238,.75)" : "rgba(255,255,255,.42)";
      ctx.arc(x, y, p.r * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  };
  frame();
}

function bindAuth() {
  $("#closeAuth").addEventListener("click", hideAuth);
  $("#authForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = $("#masterPassword").value.trim();
    if (!password) return;
    if (password === EMERGENCY_PASSWORD) {
      unlockFake(password);
      return;
    }
    try {
      await unlockReal(password);
    } catch (error) {
      $("#authMessage").textContent = t("locked");
      $("#authMessage").className = "mt-3 min-h-5 text-sm text-red-300";
      logX("[WARN] Vault verifier rejected passphrase.");
    }
  });
}

function bindGlobalActions() {
  $("#xrayToggle").addEventListener("click", () => {
    state.xray = !state.xray;
    $("#xrayPanel").classList.toggle("hidden", !state.xray);
    logX(state.xray ? "[INFO] X-Ray telemetry visible." : "[INFO] X-Ray telemetry hidden.");
  });
  $("#panicButton").addEventListener("click", panic);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.unlocked) panic();
  });
  $("#exportVault").addEventListener("click", exportVault);
  $("#importVault").addEventListener("change", importVault);
}

function showAuth() {
  const overlay = $("#authOverlay");
  overlay.classList.remove("pointer-events-none", "translate-y-4", "opacity-0");
  overlay.classList.add("opacity-100");
  overlay.setAttribute("aria-hidden", "false");
  setTimeout(() => $("#masterPassword").focus(), 120);
  logX("[AUTH] Blind input surface materialized.");
}

function hideAuth() {
  const overlay = $("#authOverlay");
  overlay.classList.add("pointer-events-none", "translate-y-4", "opacity-0");
  overlay.classList.remove("opacity-100");
  overlay.setAttribute("aria-hidden", "true");
}

async function unlockReal(password) {
  logX("[AUTH] Verifying zero-knowledge challenge...");
  const verifier = await getPayload(VERIFIER_KEY);
  if (!verifier) {
    await putPayload({ id: VERIFIER_KEY, type: "system", cipher: encrypt({ ok: true, stamp: Date.now() }, password) });
    logX("[SUCCESS] New encrypted verifier sealed.");
  } else {
    const result = decrypt(verifier.cipher, password);
    if (!result || result.ok !== true) throw new Error("bad password");
  }
  state = { ...state, unlocked: true, fake: false, password, view: "notes", items: [] };
  hideAuth();
  $("#masterPassword").value = "";
  await hydrateReal();
  openVault();
}

function unlockFake(password) {
  state = { ...state, unlocked: true, fake: true, password, view: "notes", items: decoyItems() };
  hideAuth();
  $("#masterPassword").value = "";
  logX("[AUTH] Emergency route accepted. Decoy dataset loaded.");
  openVault();
}

function openVault() {
  $("#clockScreen").classList.add("hidden");
  $("#vaultApp").classList.remove("hidden");
  $("#vaultApp").classList.add("flex");
  $("#decoyBanner").classList.toggle("hidden", !state.fake);
  $("#safeModeLabel").textContent = state.fake ? t("fakeMode") : t("realMode");
  renderShell();
  renderView();
  translate();
  refreshIcons();
}

async function hydrateReal() {
  renderSkeletons();
  const all = await getAllPayloads();
  state.items = all.filter((item) => item.id !== VERIFIER_KEY);
  logX(`[DB] Loaded ${state.items.length} encrypted payload record(s).`);
}

function renderSkeletons() {
  $("#viewHost").innerHTML = `<div class="mb-4 font-mono text-sm text-cyan-100">${t("decrypting")}...</div>
  <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">${Array.from({ length: 3 })
    .map(() => $("#skeletonTemplate").innerHTML)
    .join("")}</div>`;
}

function renderShell() {
  const buttons = categories
    .map(
      (category) => `<button class="nav-btn ${state.view === category.id ? "active" : ""}" type="button" data-view="${category.id}">
        <i data-lucide="${category.icon}" class="size-5"></i><span>${t(category.label)}</span>
      </button>`
    )
    .join("");
  $("#categoryNav").innerHTML = buttons;
  $("#mobileNav").innerHTML = buttons.replaceAll("nav-btn", "nav-btn min-w-max");
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      renderShell();
      renderView();
    });
  });
  $("#viewTitle").textContent = t(categories.find((c) => c.id === state.view).label);
  refreshIcons();
}

function renderView() {
  $("#viewTitle").textContent = t(categories.find((c) => c.id === state.view).label);
  if (state.view === "notes") renderNotes();
  if (state.view === "gallery") renderGallery();
  if (state.view === "videos") renderVideos();
  if (state.view === "bookmarks") renderBookmarks();
  refreshIcons();
}

function renderNotes() {
  const notes = state.items.filter((item) => item.type === "note");
  $("#viewHost").innerHTML = `
    <div class="grid gap-5 xl:grid-cols-[minmax(360px,480px),1fr]">
      <form id="noteForm" class="glass-panel rounded-2xl p-5">
        <h2 class="mb-4 font-display text-xl font-bold">${t("addNote")}</h2>
        <input id="noteTitleInput" class="mb-3 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/50" placeholder="${t("noteTitle")}" />
        <textarea id="noteBodyInput" class="h-64 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm outline-none focus:border-cyan-300/50" placeholder="${t("noteBody")}"></textarea>
        <button class="primary-btn mt-4 px-5" type="submit"><i data-lucide="shield-check"></i>${t("saveNote")}</button>
      </form>
      <div class="grid gap-4">${notes.length ? notes.map(noteCard).join("") : emptyState(t("noNotes"))}</div>
    </div>`;
  $("#noteForm").addEventListener("submit", saveNote);
  bindDeleteButtons();
}

function noteCard(item) {
  const data = itemData(item);
  return `<article class="media-tile glass-panel rounded-2xl p-5">
    <div class="mb-3 flex items-start justify-between gap-3">
      <h3 class="font-display text-lg font-bold">${escapeHtml(data.title)}</h3>
      ${deleteButton(item.id)}
    </div>
    <div class="markdown-preview text-sm leading-6">${markdown(data.body)}</div>
  </article>`;
}

async function saveNote(event) {
  event.preventDefault();
  const title = $("#noteTitleInput").value.trim() || t("noteTitle");
  const body = $("#noteBodyInput").value.trim();
  if (!body) return;
  await addEncryptedItem("note", { title, body, createdAt: Date.now() });
  renderView();
}

function renderGallery() {
  const images = state.items.filter((item) => item.type === "image");
  $("#viewHost").innerHTML = `${dropZone("imageDrop", "imageInput", t("dropImages"), t("chooseImages"), "image/png,image/jpeg,image/webp", true)}
    <div class="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">${images.map(imageCard).join("")}</div>`;
  setupDrop("imageDrop", "imageInput", "image");
  bindDeleteButtons();
}

function imageCard(item) {
  const data = itemData(item);
  return `<article class="media-tile glass-panel rounded-2xl p-3">
    <img src="${data.base64}" alt="${escapeHtml(data.name)}" class="h-56 w-full rounded-xl object-cover" />
    <div class="mt-3 flex items-center justify-between gap-3">
      <p class="truncate text-sm text-zinc-300">${escapeHtml(data.name)}</p>
      ${deleteButton(item.id)}
    </div>
  </article>`;
}

function renderVideos() {
  const videos = state.items.filter((item) => item.type === "video");
  $("#viewHost").innerHTML = `${dropZone("videoDrop", "videoInput", t("dropVideos"), t("chooseVideos"), "video/*", true)}
    <div class="mt-5 grid gap-4 xl:grid-cols-2">${videos.map(videoCard).join("")}</div>`;
  setupDrop("videoDrop", "videoInput", "video");
  bindDeleteButtons();
}

function videoCard(item) {
  const data = itemData(item);
  return `<article class="media-tile glass-panel rounded-2xl p-3">
    <video src="${data.base64}" controls preload="metadata" class="aspect-video w-full rounded-xl bg-black"></video>
    <div class="mt-3 flex items-center justify-between gap-3">
      <p class="truncate text-sm text-zinc-300">${escapeHtml(data.name)}</p>
      ${deleteButton(item.id)}
    </div>
  </article>`;
}

function renderBookmarks() {
  const bookmarks = state.items.filter((item) => item.type === "bookmark");
  $("#viewHost").innerHTML = `<form id="bookmarkForm" class="glass-panel grid gap-3 rounded-2xl p-5 md:grid-cols-[1fr,1.4fr,auto]">
      <input id="bookmarkAlias" class="rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/50" placeholder="${t("alias")}" />
      <input id="bookmarkUrl" class="rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/50" placeholder="${t("url")}" />
      <button class="primary-btn px-5" type="submit"><i data-lucide="plus"></i>${t("addBookmark")}</button>
    </form>
    <div class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">${bookmarks.map(bookmarkCard).join("")}</div>`;
  $("#bookmarkForm").addEventListener("submit", saveBookmark);
  bindDeleteButtons();
}

function bookmarkCard(item) {
  const data = itemData(item);
  return `<article class="media-tile glass-panel rounded-2xl p-5">
    <div class="mb-4 flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 class="truncate font-display text-lg font-bold">${escapeHtml(data.alias)}</h3>
        <p class="truncate font-mono text-xs text-cyan-200/70">${escapeHtml(data.url)}</p>
      </div>
      ${deleteButton(item.id)}
    </div>
    <a class="ghost-btn w-full" href="${safeUrl(data.url)}" target="_blank" rel="noreferrer"><i data-lucide="external-link"></i>${t("open")}</a>
  </article>`;
}

async function saveBookmark(event) {
  event.preventDefault();
  const alias = $("#bookmarkAlias").value.trim();
  const url = $("#bookmarkUrl").value.trim();
  if (!alias || !url) return;
  await addEncryptedItem("bookmark", { alias, url, createdAt: Date.now() });
  renderView();
}

function dropZone(id, inputId, title, button, accept, multiple) {
  return `<label id="${id}" class="drop-zone block rounded-2xl p-8 text-center transition">
    <i data-lucide="cloud-upload" class="mx-auto mb-3 size-9 text-cyan-200"></i>
    <p class="font-display text-xl font-bold">${title}</p>
    <span class="ghost-btn pointer-events-none mt-4">${button}</span>
    <input id="${inputId}" type="file" accept="${accept}" ${multiple ? "multiple" : ""} class="sr-only" />
  </label>`;
}

function setupDrop(zoneId, inputId, type) {
  const zone = $(`#${zoneId}`);
  const input = $(`#${inputId}`);
  ["dragenter", "dragover"].forEach((eventName) => {
    zone.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.add("dragging");
    });
  });
  ["dragleave", "drop"].forEach((eventName) => {
    zone.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.remove("dragging");
    });
  });
  zone.addEventListener("drop", (event) => ingestFiles([...event.dataTransfer.files], type));
  input.addEventListener("change", () => ingestFiles([...input.files], type));
}

async function ingestFiles(files, type) {
  for (const file of files) {
    if (type === "image" && !file.type.startsWith("image/")) continue;
    if (type === "video" && !file.type.startsWith("video/")) continue;
    logX(`[INFO] Converting ${file.name} to Base64...`);
    const base64 = await fileToBase64(file);
    logX("[SUCCESS] AES-256 block encrypted.");
    await addEncryptedItem(type, { name: file.name, size: file.size, mime: file.type, base64, createdAt: Date.now() });
  }
  renderView();
}

async function addEncryptedItem(type, data) {
  if (state.fake) {
    state.items.unshift({ id: crypto.randomUUID(), type, data });
    return;
  }
  const item = { id: crypto.randomUUID(), type, cipher: encrypt(data, state.password), createdAt: Date.now() };
  await putPayload(item);
  state.items.unshift(item);
  logX("[DB] Writing encrypted payload to IndexedDB...");
}

function itemData(item) {
  if (item.data) return item.data;
  const data = decrypt(item.cipher, state.password);
  if (!data) return {};
  logX(`[SUCCESS] Decrypted ${item.type} fragment in memory.`);
  return data;
}

function bindDeleteButtons() {
  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.delete;
      state.items = state.items.filter((item) => item.id !== id);
      if (!state.fake) await deletePayload(id);
      logX("[DB] Encrypted payload removed.");
      renderView();
    });
  });
}

function deleteButton(id) {
  return `<button class="icon-btn shrink-0" type="button" data-delete="${id}" aria-label="${t("delete")}"><i data-lucide="trash-2" class="size-4"></i></button>`;
}

function emptyState(text) {
  return `<div class="glass-panel rounded-2xl p-8 text-center text-zinc-400">${text}</div>`;
}

function encrypt(value, password) {
  if (!window.CryptoJS) throw new Error("CryptoJS unavailable");
  return CryptoJS.AES.encrypt(JSON.stringify(value), password).toString();
}

function decrypt(cipher, password) {
  try {
    if (!window.CryptoJS) throw new Error("CryptoJS unavailable");
    const bytes = CryptoJS.AES.decrypt(cipher, password);
    const plain = bytes.toString(CryptoJS.enc.Utf8);
    return plain ? JSON.parse(plain) : null;
  } catch {
    return null;
  }
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function tx(mode = "readonly") {
  return db.transaction(STORE, mode).objectStore(STORE);
}

function getPayload(id) {
  return requestToPromise(tx().get(id));
}

function getAllPayloads() {
  return requestToPromise(tx().getAll());
}

function putPayload(value) {
  return requestToPromise(tx("readwrite").put(value));
}

function deletePayload(id) {
  return requestToPromise(tx("readwrite").delete(id));
}

function clearPayloads() {
  return requestToPromise(tx("readwrite").clear());
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function exportVault() {
  if (state.fake) {
    logX("[WARN] Decoy vault export suppressed.");
    return;
  }
  const records = await getAllPayloads();
  if (!records.length) {
    logX(`[WARN] ${t("emptyExport")}`);
    return;
  }
  const packageCipher = encrypt({ exportedAt: new Date().toISOString(), records }, state.password);
  downloadBlob(new Blob([packageCipher], { type: "application/x-shadowvault" }), `shadowvault-${Date.now()}.vault`);
  logX(`[SUCCESS] ${t("exported")}`);
}

async function importVault(event) {
  const file = event.target.files[0];
  if (!file || state.fake) return;
  const text = await file.text();
  const payload = decrypt(text, state.password);
  if (!payload || !Array.isArray(payload.records)) {
    logX("[ERROR] Import package rejected.");
    return;
  }
  await clearPayloads();
  for (const record of payload.records) await putPayload(record);
  await hydrateReal();
  renderView();
  logX(`[SUCCESS] ${t("imported")}`);
  event.target.value = "";
}

function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

function panic() {
  logX("[PANIC] Purging decrypted state and locking shell.");
  state = { unlocked: false, fake: false, password: "", view: "notes", xray: false, items: [] };
  $("#vaultApp").classList.add("hidden");
  $("#vaultApp").classList.remove("flex");
  $("#clockScreen").classList.remove("hidden");
  $("#xrayPanel").classList.add("hidden");
  window.location.assign(PANIC_URL);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function logX(message) {
  const log = $("#xrayLog");
  if (!log) return;
  const row = document.createElement("div");
  row.textContent = `${new Date().toLocaleTimeString([], { hour12: false })} ${message}`;
  log.append(row);
  while (log.children.length > 80) log.firstElementChild.remove();
  log.scrollTop = log.scrollHeight;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function markdown(source = "") {
  const escaped = escapeHtml(source);
  return escaped
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br />");
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function safeUrl(value = "") {
  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

function decoyItems() {
  const svg = (label, a, b) =>
    `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="900" height="620" rx="34" fill="url(#g)"/><circle cx="690" cy="150" r="84" fill="rgba(255,255,255,.25)"/><text x="64" y="520" font-family="Arial" font-size="54" font-weight="700" fill="white">${label}</text></svg>`)}`;
  return [
    { id: "fake-1", type: "note", data: { title: "Travel checklist", body: "- charger\n- passport\n- headphones" } },
    { id: "fake-2", type: "note", data: { title: "Wi-Fi", body: "**Guest network:** Cafe-Archive\n`summer2026`" } },
    { id: "fake-3", type: "image", data: { name: "city-wallpaper.png", base64: svg("City wallpaper", "#0ea5e9", "#7c3aed") } },
    { id: "fake-4", type: "image", data: { name: "moodboard.webp", base64: svg("Moodboard", "#16a34a", "#0891b2") } },
    { id: "fake-5", type: "bookmark", data: { alias: "Wikipedia", url: "https://www.wikipedia.org/" } }
  ];
}
