"use strict";

/* Real stock as listed on albansmotors.co.uk (checked 18 Dec 2026).
   Nothing here is invented: name, year, price, miles, fuel, photo, details link. */
const IMG = (stockId, hash, w, h, fit) =>
  `https://media.dealershub.co.uk/dealershub/stock/stock-images/49/${stockId}/VehicleImages/${hash}.jpg/w=${w},h=${h},fit=${fit}`;
const DETAILS = (stockId) => `https://albansmotors.co.uk/get-car-details?stockId=${stockId}`;

const CARS = [
  { id: 94207, year: 2023, name: "BMW Z4 3.0 M40i Auto sDrive", price: 42999, miles: 8100, fuel: "Petrol", fuelKey: "petrol", hash: "a9ee1c812d4343cc888cce027d76b494", featured: true, note: "One owner · full BMW history" },
  { id: 86912, year: 2019, name: "Mercedes-Benz GLC", price: 40999, miles: 45000, fuel: "Petrol", fuelKey: "petrol", hash: "eaa7d42b7729462ba997eaedab75df0c" },
  { id: 96103, year: 2025, name: "Volvo EX30", price: 25498, miles: 21650, fuel: "Electric", fuelKey: "electric", hash: "a91c6c9ab06546a58615ce2582fec4b4" },
  { id: 93817, year: 2021, name: "Volkswagen Golf", price: 24981, miles: 44000, fuel: "Petrol", fuelKey: "petrol", hash: "68660436c95a49dfad2d1763cb695026" },
  { id: 86906, year: 2022, name: "Mercedes-Benz GLA", price: 23999, miles: 45600, fuel: "Diesel", fuelKey: "diesel", hash: "eb7b0134615a43c1aadafbc9ac5e7069", reserved: true },
  { id: 93897, year: 2023, name: "Audi A3", price: 23999, miles: 9500, fuel: "Petrol", fuelKey: "petrol", hash: "ea93cad4b08742af8ff373901bf214b1" },
  { id: 94548, year: 2021, name: "BMW 3 Series", price: 23499, miles: 42445, fuel: "Petrol", fuelKey: "petrol", hash: "56fc84b5257d4278b04a7d8f9ed9ad78" },
  { id: 90124, year: 2023, name: "Nissan X-Trail", price: 22499, miles: 30000, fuel: "Petrol hybrid", fuelKey: "hybrid", hash: "1dcbc3c5831d4b69b7484b44ac84c773" },
  { id: 92220, year: 2017, name: "Audi S5", price: 21000, miles: 43800, fuel: "Petrol", fuelKey: "petrol", hash: "4d3b52a939a54f5a99a798cef4563c59" },
];

/* Extra Z4 frames for the gallery (exterior first, as listed). */
const Z4_GALLERY = [
  "65d2b80a6a8f45cca61345860608c93a", "bf93e938ea14499a9fe0dbb307ca534c",
  "04b416138b9d492782b441c9bb17b8cb", "59e2901d14fd43ea96a5b957e65e1859",
  "d21c30fd61f54d10848de79429a4f882", "90c38d65f14640a1bc9e1c17ad279ce3",
  "3618e466deb34353ab5976b5d76b037a", "2ec3fd40d38b4b70b1d546d388d441fe",
  "ef906925fe9d4830a90e77f9fd75c9e3", "845d351e13c3459d8dceed473e7d98cc",
  "dec4d5a893af41da839de76cb0b97dbf", "f0fc95a282054b71b89f4fb01ee57b16",
];

const gbp = (n) => "£" + Math.round(n).toLocaleString("en-GB");
const num = (n) => n.toLocaleString("en-GB");
const $ = (id) => document.getElementById(id);
const carLabel = (c) => `${c.year} ${c.name}`;
const carMeta = (c) => `${num(c.miles)} miles · ${c.fuel} · Automatic${c.note ? " · " + c.note : ""}`;

/* ---------- 2 · the lot ---------- */
function renderLot() {
  $("lotGrid").innerHTML = CARS.map((c) => `
    <a class="car-card" href="${DETAILS(c.id)}">
      <span class="car-photo">
        <img src="${IMG(c.id, c.hash, 800, 600, "cover")}" alt="${carLabel(c)} at Albans Motors" loading="lazy">
        ${c.reserved ? '<span class="badge-reserved">Reserved</span>' : ""}
        ${c.featured ? '<span class="badge-featured">Featured</span>' : ""}
      </span>
      <span class="car-body">
        <span class="car-name">${carLabel(c)}</span>
        <span class="car-meta">${carMeta(c)}</span>
        <span class="car-foot"><span class="car-price">${gbp(c.price)}</span><span class="car-cta">Full details</span></span>
      </span>
    </a>`).join("");
}

/* ---------- 3 · combination finder ---------- */
const finderState = { budget: 45000, miles: 50000, fuel: "any" };

function filterCars({ budget, miles, fuel }) {
  return CARS.filter((c) =>
    c.price <= budget && c.miles <= miles && (fuel === "any" || c.fuelKey === fuel));
}

function renderFinder() {
  const hits = filterCars(finderState);
  $("budgetOut").textContent = gbp(finderState.budget);
  $("milesOut").textContent = num(finderState.miles) + " miles";
  $("finderCount").textContent = hits.length === 0
    ? "No car matches that combination."
    : hits.length === 1 ? "1 car matches." : `${hits.length} cars match.`;
  $("finderResults").innerHTML = hits.length === 0
    ? `<div class="finder-empty">Nothing on the lot fits that combination right now.<br>Loosen one dial — or call us on 01727 620163 and tell us what you are after.</div>`
    : hits.map((c) => `
      <a class="finder-row" href="${DETAILS(c.id)}">
        <img src="${IMG(c.id, c.hash, 800, 600, "cover")}" alt="${carLabel(c)}" loading="lazy">
        <span>
          <span class="car-name">${carLabel(c)}${c.reserved ? " — Reserved" : ""}</span><br>
          <span class="car-meta">${carMeta(c)}</span>
        </span>
        <span class="car-price">${gbp(c.price)}</span>
      </a>`).join("");
}

function initFinder() {
  $("budgetRange").addEventListener("input", (e) => { finderState.budget = +e.target.value; renderFinder(); });
  $("milesRange").addEventListener("input", (e) => { finderState.miles = +e.target.value; renderFinder(); });
  $("fuelPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    document.querySelectorAll("#fuelPills .pill").forEach((p) => {
      p.classList.toggle("is-on", p === btn);
      p.setAttribute("aria-pressed", String(p === btn));
    });
    finderState.fuel = btn.dataset.fuel;
    renderFinder();
  });
  renderFinder();
}

/* ---------- 4 · compare ---------- */
function compareVerdict(a, b) {
  if (a.id === b.id) return ["Same car twice — pick a different second car to settle it."];
  const lines = [];
  const cheaper = a.price < b.price ? a : b;
  const pricier = cheaper === a ? b : a;
  lines.push(a.price === b.price
    ? `Same money: both are ${gbp(a.price)}.`
    : `<strong>${carLabel(cheaper)}</strong> is cheaper by ${gbp(pricier.price - cheaper.price)}.`);
  const lower = a.miles < b.miles ? a : b;
  const higher = lower === a ? b : a;
  lines.push(a.miles === b.miles
    ? `Same mileage: both on ${num(a.miles)} miles.`
    : `<strong>${carLabel(lower)}</strong> has ${num(higher.miles - lower.miles)} fewer miles.`);
  const newer = a.year > b.year ? a : b;
  const older = newer === a ? b : a;
  lines.push(a.year === b.year
    ? `Same year: both ${a.year}.`
    : `<strong>${carLabel(newer)}</strong> is ${newer.year - older.year} year${newer.year - older.year === 1 ? "" : "s"} newer.`);
  return lines;
}

function compareCard(c, other) {
  const win = (mine, theirs, lowerWins) =>
    mine === theirs ? "" : (lowerWins ? mine < theirs : mine > theirs) ? "win" : "";
  return `
    <article class="compare-card">
      <div class="car-photo"><img src="${IMG(c.id, c.hash, 800, 600, "cover")}" alt="${carLabel(c)} at Albans Motors" loading="lazy">
      ${c.reserved ? '<span class="badge-reserved">Reserved</span>' : ""}</div>
      <div class="compare-body">
        <h3>${carLabel(c)}</h3>
        <dl class="spec-rows">
          <div><dt>Price</dt><dd class="${win(c.price, other.price, true)}">${gbp(c.price)}</dd></div>
          <div><dt>Year</dt><dd class="${win(c.year, other.year, false)}">${c.year}</dd></div>
          <div><dt>Mileage</dt><dd class="${win(c.miles, other.miles, true)}">${num(c.miles)} miles</dd></div>
          <div><dt>Fuel</dt><dd>${c.fuel}</dd></div>
          <div><dt>Gearbox</dt><dd>Automatic</dd></div>
        </dl>
        <a class="compare-link" href="${DETAILS(c.id)}">Full details</a>
      </div>
    </article>`;
}

function renderCompare() {
  const a = CARS.find((c) => c.id === +$("compareA").value);
  const b = CARS.find((c) => c.id === +$("compareB").value);
  $("compareGrid").innerHTML = compareCard(a, b) + compareCard(b, a);
  $("verdict").innerHTML = compareVerdict(a, b).map((l) => `<li>${l}</li>`).join("");
}

function fillSelect(el, selectedId) {
  el.innerHTML = CARS.map((c) =>
    `<option value="${c.id}"${c.id === selectedId ? " selected" : ""}>${c.year} ${c.name.split(" Auto")[0]} — ${gbp(c.price)}</option>`).join("");
}

function initCompare() {
  fillSelect($("compareA"), 94207); /* Z4 */
  fillSelect($("compareB"), 86912); /* GLC */
  $("compareA").addEventListener("change", renderCompare);
  $("compareB").addEventListener("change", renderCompare);
  renderCompare();
}

/* ---------- 5 · monthly cost calculator ---------- */
function monthlyPayment(price, deposit, months, aprPercent) {
  const credit = Math.max(price - deposit, 0);
  const r = aprPercent / 100 / 12;
  if (credit === 0) return { credit, monthly: 0, total: deposit };
  const monthly = r === 0 ? credit / months : (credit * r) / (1 - Math.pow(1 + r, -months));
  return { credit, monthly, total: deposit + monthly * months };
}

function renderCalc() {
  const car = CARS.find((c) => c.id === +$("calcCar").value);
  const deposit = Math.min(+$("depositRange").value, car.price);
  const months = +$("termRange").value;
  const apr = +$("aprRange").value;
  const { credit, monthly, total } = monthlyPayment(car.price, deposit, months, apr);
  $("depositOut").textContent = gbp(deposit);
  $("termOut").textContent = months + " months";
  $("aprOut").textContent = apr.toFixed(1) + "%";
  $("monthlyOut").textContent = gbp(monthly);
  $("calcPrice").textContent = gbp(car.price);
  $("calcCredit").textContent = gbp(credit);
  $("calcTotal").textContent = gbp(total);
}

function initCalc() {
  fillSelect($("calcCar"), 94207); /* default the Z4 */
  ["calcCar", "depositRange", "termRange", "aprRange"].forEach((id) =>
    $(id).addEventListener("input", renderCalc));
  renderCalc();
}

/* ---------- 6 · gallery ---------- */
function renderGallery() {
  $("galleryGrid").innerHTML = Z4_GALLERY.map((hash, i) => `
    <figure><img src="${IMG(94207, hash, 800, 600, "cover")}" alt="2023 BMW Z4 M40i, photo ${i + 1} of ${Z4_GALLERY.length}" loading="lazy"></figure>`).join("");
}

/* ---------- scroll-linked hero + chapters ---------- */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Hero tour: all 93 real listing photos, in listing order, inside
   and out. No generated imagery. Scroll through the tall track
   crossfades photo to photo on canvas (subtle scale per photo);
   the HUD slider scrubs manually (arrow keys when focused) and
   shows stage + counter. Photos preload progressively (first,
   last, stage starts, every 6th, then the rest; Save-Data gets
   every 3rd) and drawing uses the nearest loaded photo.
   Reduced motion: static-height hero, slider steps photos on the
   poster image with no animation. No-JS: first photo static. */
const TOUR_PHOTOS = 93;
const TOUR_STAGES = [
  [1, "Outside · roof up"],
  [9, "Outside · roof down"],
  [22, "Inside · open cabin"],
  [28, "Engine bay and screen"],
  [32, "Inside · seats and controls"],
  [51, "Outside · wheels and details"],
  [68, "Inside · seats, storage and doors"],
  [81, "Rear details"],
  [86, "Cockpit and screens"],
];
const tourSrc = (i) => `assets/tour/photo-${String(i + 1).padStart(3, "0")}.webp`;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const fadeBetween = (p, from, to) => clamp01((p - from) / (to - from));
const stageFor = (photoNumber) => {
  let label = TOUR_STAGES[0][1];
  for (const [from, name] of TOUR_STAGES) if (photoNumber >= from) label = name;
  return label;
};

function initHeroScroll() {
  const hero = $("hero");
  const canvas = $("heroCanvas");
  const poster = $("heroPoster");
  const inner = $("heroInner");
  const endPill = $("heroEnd");
  const cue = $("scrollCue");
  const bar = $("tourBar");
  const stageEl = $("tourStage");
  const countEl = $("tourCount");
  const slider = $("tourSlider");
  document.documentElement.classList.add("tour-ready");

  const photos = new Array(TOUR_PHOTOS).fill(null);
  let loadedCount = 0;
  let drawnKey = "";
  let target = 0;   /* scroll position in tour, 0..1 */
  let display = 0;  /* lerped value actually drawn */
  let rafId = null;
  let sliderHeld = false;

  function renderMeta(pos) {
    const n = Math.min(TOUR_PHOTOS, Math.max(1, Math.round(pos) + 1));
    const stage = stageFor(n);
    if (countEl.textContent !== `${n} / ${TOUR_PHOTOS}`) countEl.textContent = `${n} / ${TOUR_PHOTOS}`;
    if (stageEl.textContent !== stage) stageEl.textContent = stage;
    if (!sliderHeld && Number(slider.value) !== n) slider.value = String(n);
    hero.dataset.photo = String(n);
    hero.dataset.stage = stage;
    return n;
  }

  if (reducedMotion) {
    /* Static hero; slider steps the poster photo, no animation. */
    const show = (n) => {
      poster.src = tourSrc(n - 1);
      renderMeta(n - 1);
      bar.style.transform = `scaleX(${(n - 1) / (TOUR_PHOTOS - 1)})`;
      hero.dataset.progress = ((n - 1) / (TOUR_PHOTOS - 1)).toFixed(3);
    };
    slider.addEventListener("input", () => show(Number(slider.value)));
    show(1);
    window.__tour = {
      get photoIndex() { return Number(slider.value) - 1; },
      get loadedCount() { return loadedCount; },
      get progress() { return (Number(slider.value) - 1) / (TOUR_PHOTOS - 1); },
      photoCount: TOUR_PHOTOS,
    };
    return;
  }

  document.documentElement.classList.add("tour-on");
  const ctx = canvas.getContext("2d");

  function sizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(2, Math.round(rect.width * scale));
    const h = Math.max(2, Math.round(rect.height * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      drawnKey = "";
    }
  }

  function nearestLoaded(want) {
    if (photos[want]) return want;
    for (let d = 1; d < TOUR_PHOTOS; d++) {
      if (want - d >= 0 && photos[want - d]) return want - d;
      if (want + d < TOUR_PHOTOS && photos[want + d]) return want + d;
    }
    return -1;
  }

  function drawPhoto(img, alpha, zoom) {
    const cw = canvas.width, ch = canvas.height;
    ctx.globalAlpha = alpha;
    if (cw / ch < 0.9) {
      /* Portrait: 4:3 photos at 1.3x width, centred high, so cars
         and interiors stay readable instead of cover-cropping to
         a centre sliver. Dark ground fills top/bottom. */
      const dw = cw * 1.3 * zoom;
      const dh = dw * img.naturalHeight / img.naturalWidth;
      ctx.drawImage(img, (cw - dw) / 2, ch * 0.42 - dh / 2, dw, dh);
    } else {
      const srcRatio = img.naturalWidth / img.naturalHeight;
      let sw, sh;
      if (cw / ch > srcRatio) { sw = img.naturalWidth; sh = sw * ch / cw; }
      else { sh = img.naturalHeight; sw = sh * cw / ch; }
      sw /= zoom; sh /= zoom;
      const sx = Math.min(img.naturalWidth - sw, Math.max(0, 0.5 * img.naturalWidth - sw / 2));
      const sy = Math.min(img.naturalHeight - sh, Math.max(0, 0.52 * img.naturalHeight - sh / 2));
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }
    ctx.globalAlpha = 1;
  }

  function draw(p) {
    const pos = clamp01(p) * (TOUR_PHOTOS - 1);
    const base = Math.min(TOUR_PHOTOS - 1, Math.floor(pos));
    const frac = pos - base;
    const idxA = nearestLoaded(base);
    if (idxA === -1) return;
    const idxB = base + 1 < TOUR_PHOTOS ? nearestLoaded(base + 1) : idxA;
    const key = `${idxA}|${idxB}|${frac.toFixed(3)}|${canvas.width}x${canvas.height}`;
    sizeCanvas();
    if (key === drawnKey) return;
    drawnKey = key;
    ctx.fillStyle = "#232323";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawPhoto(photos[idxA], 1, 1 + frac * 0.04);
    if (idxB !== idxA && frac > 0.001) drawPhoto(photos[idxB], frac, 1 + (frac - 1) * 0.04);
    canvas.classList.add("is-ready");
    renderMeta(pos);
  }

  function renderCopy(p) {
    const copyOut = fadeBetween(p, 0.012, 0.07);
    inner.style.opacity = String(1 - copyOut);
    inner.style.transform = `translateY(${copyOut * -46}px)`;
    inner.classList.toggle("is-gone", copyOut > 0.95);
    const endIn = fadeBetween(p, 0.94, 0.995);
    endPill.style.opacity = String(endIn);
    endPill.style.transform = `translateY(${(1 - endIn) * 16}px)`;
    endPill.classList.toggle("is-on", endIn > 0.6);
    cue.style.opacity = String(1 - fadeBetween(p, 0.004, 0.03));
    bar.style.transform = `scaleX(${p})`;
    hero.dataset.progress = p.toFixed(3);
  }

  function tick() {
    rafId = null;
    const diff = target - display;
    if (Math.abs(diff) < 0.0004) {
      display = target;
      draw(display);
      renderCopy(display);
      return;
    }
    display += diff * 0.18;
    draw(display);
    renderCopy(display);
    rafId = requestAnimationFrame(tick);
  }
  const kick = () => { if (rafId === null) rafId = requestAnimationFrame(tick); };

  function scrollProgress() {
    const travel = hero.offsetHeight - window.innerHeight;
    if (travel <= 0) return 0;
    return clamp01(-hero.getBoundingClientRect().top / travel);
  }
  function scrollToProgress(p) {
    const travel = hero.offsetHeight - window.innerHeight;
    window.scrollTo({ top: hero.offsetTop + clamp01(p) * travel, behavior: "instant" });
    target = scrollProgress();
    kick();
  }

  slider.addEventListener("pointerdown", () => { sliderHeld = true; });
  window.addEventListener("pointerup", () => { sliderHeld = false; });
  slider.addEventListener("input", () => {
    const n = Number(slider.value);
    renderMeta(n - 1);
    scrollToProgress((n - 1) / (TOUR_PHOTOS - 1));
  });

  function preload() {
    const saveData = navigator.connection && navigator.connection.saveData;
    const stride = saveData ? 3 : 6;
    const order = [0, TOUR_PHOTOS - 1, ...TOUR_STAGES.map(([from]) => from - 1)];
    for (let i = stride; i < TOUR_PHOTOS; i += stride) order.push(i);
    if (!saveData) for (let i = 1; i < TOUR_PHOTOS; i++) order.push(i);
    const seen = new Set();
    const queue = order.filter((i) => !seen.has(i) && seen.add(i));
    let next = 0, active = 0;
    const pump = () => {
      while (active < 6 && next < queue.length) {
        const i = queue[next++];
        active++;
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          photos[i] = img;
          loadedCount++;
          active--;
          drawnKey = ""; /* a nearer photo may now exist */
          draw(display);
          pump();
        };
        img.onerror = () => { active--; pump(); };
        img.src = tourSrc(i);
      }
    };
    pump();
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      target = scrollProgress();
      kick();
    });
  }, { passive: true });
  window.addEventListener("resize", () => { drawnKey = ""; draw(display); });

  /* ?tour=50 deep-links a scrub state (screenshots / testing). */
  const startParam = new URLSearchParams(location.search).get("tour");
  if (startParam !== null && !Number.isNaN(Number(startParam))) {
    const p = clamp01(Number(startParam) / 100);
    const travel = hero.offsetHeight - window.innerHeight;
    window.scrollTo({ top: hero.offsetTop + p * travel, behavior: "instant" });
    target = display = scrollProgress();
  } else {
    target = display = scrollProgress();
  }
  draw(display);
  renderCopy(display);
  renderMeta(display * (TOUR_PHOTOS - 1));
  preload();

  window.__tour = {
    get photoIndex() { return Math.round(display * (TOUR_PHOTOS - 1)); },
    get loadedCount() { return loadedCount; },
    get progress() { return display; },
    photoCount: TOUR_PHOTOS,
    setProgress(p) { scrollToProgress(p); },
  };
}

function initChapters() {
  const steps = document.querySelectorAll(".chapter-step");
  const imgs = document.querySelectorAll(".chapter-img");
  const texts = document.querySelectorAll(".chapter-text");
  const dots = document.querySelectorAll(".chapter-dots i");
  const setChapter = (n) => {
    imgs.forEach((el) => el.classList.toggle("is-on", +el.dataset.chapter === n));
    texts.forEach((el) => el.classList.toggle("is-on", +el.dataset.chapter === n));
    dots.forEach((el, i) => el.classList.toggle("is-on", i === n));
  };
  if (reducedMotion || !("IntersectionObserver" in window)) { setChapter(3); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setChapter(+en.target.dataset.step); });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => io.observe(s));
}

/* ---------- boot ---------- */
renderLot();
initFinder();
initCompare();
initCalc();
renderGallery();
initHeroScroll();
initChapters();

/* Self-test hook for verification: /?selftest writes results into the DOM. */
if (new URLSearchParams(location.search).has("selftest")) {
  const t = [];
  t.push("finder-all=" + filterCars({ budget: 45000, miles: 50000, fuel: "any" }).length);
  t.push("finder-25k=" + filterCars({ budget: 25000, miles: 50000, fuel: "any" }).length);
  t.push("finder-electric=" + filterCars({ budget: 45000, miles: 50000, fuel: "electric" }).map((c) => c.name).join("|"));
  t.push("finder-none=" + filterCars({ budget: 20000, miles: 10000, fuel: "diesel" }).length);
  const z4 = CARS[0], glc = CARS[1];
  t.push("verdict=" + compareVerdict(z4, glc).join(" // ").replace(/<[^>]+>/g, ""));
  const m = monthlyPayment(42999, 5000, 48, 9.9);
  t.push("calc-monthly=" + m.monthly.toFixed(2));
  t.push("calc-zero-apr=" + monthlyPayment(24000, 0, 48, 0).monthly.toFixed(2));
  t.push("calc-full-deposit=" + monthlyPayment(42999, 42999, 48, 9.9).monthly.toFixed(2));
  t.push("tour-on=" + document.documentElement.classList.contains("tour-on"));
  t.push("tour-photos=" + (window.__tour ? window.__tour.photoCount : "none"));
  t.push("tour-progress=" + (window.__tour ? window.__tour.progress.toFixed(3) : "none"));
  t.push("overflow-x=" + (document.documentElement.scrollWidth - window.innerWidth));
  const pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = t.join("\n");
  document.body.appendChild(pre);
}
