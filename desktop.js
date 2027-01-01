// Everything that makes the page feel like a desktop:
// start-up screen, themes, window buttons, dragging and the water ripple.
{
const root = document.documentElement;
const save = (where, key, value) => { try { where.setItem(key, value); } catch {} };

/* ---------- Start-up screen ---------- */
if (root.classList.contains("starting")) {
  const LENGTH = 1700;                                  // how long it lasts, in milliseconds
  const steps = ["Ironing the gingham", "Making coffee", "Choosing a fabric", "Opening the windows"];
  const begun = performance.now();
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    save(sessionStorage, "started", "yes");
    $("boot").classList.add("up");
    setTimeout(() => root.classList.remove("starting"), 650);
  };
  const tick = now => {
    if (over) return;
    const part = Math.min(1, (now - begun) / LENGTH);
    $("boot-bar").style.width = Math.ceil(part * 17) / 17 * 100 + "%";
    $("boot-step").textContent = steps[Math.min(steps.length - 1, Math.floor(part * steps.length))];
    part < 1 ? requestAnimationFrame(tick) : setTimeout(finish, 150);
  };
  requestAnimationFrame(tick);
  $("boot").addEventListener("click", finish);            // a click anywhere skips it
  addEventListener("keydown", finish, { once: true });
}

/* ---------- Themes ---------- */
const themes = { pink: ["rgba(250,180,188,.55)", "#fdf7f6"], green: ["rgba(141,181,118,.5)", "#fffdf3"], yellow: ["rgba(245,190,95,.55)", "#fff"] };
for (const [name, [check, ground]] of Object.entries(themes)) {
  const b = document.createElement("button");
  b.title = b.ariaLabel = `${name[0].toUpperCase() + name.slice(1)} background`;
  b.style.background = `repeating-linear-gradient(0deg,${check} 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,${check} 0 8px,transparent 8px 16px),${ground}`;
  b.ariaPressed = String((root.dataset.theme || "pink") === name);
  b.addEventListener("click", () => {
    root.dataset.theme = name;
    save(localStorage, "theme", name);
    for (const other of $("themes").children) other.ariaPressed = String(other === b);
  });
  $("themes").append(b);
}

/* ---------- Dragging ---------- */
const canDrag = matchMedia("(pointer: fine) and (min-width: 901px)");
let front = 10;
const raise = el => el.style.zIndex = front = Math.min(front + 1, 890);

function draggable(el, handle = el) {
  let x = 0, y = 0;
  const limit = (v, low, high) => Math.max(low, Math.min(high, v));
  const moveBy = (dx, dy) => {
    // keep at least part of it on the page
    const box = el.getBoundingClientRect(), left = box.left + scrollX, top = box.top + scrollY;
    dx = limit(dx, 80 - left - box.width, root.clientWidth - 80 - left);
    dy = limit(dy, -top, root.scrollHeight - 130 - top);
    x += dx; y += dy;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  handle.addEventListener("pointerdown", e => {
    if (e.button || !canDrag.matches || e.target.closest("button") || el.classList.contains("full")) return;
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    raise(el);
    if (el === handle) el.classList.add("held");
    let px = e.pageX, py = e.pageY;
    const move = m => { moveBy(m.pageX - px, m.pageY - py); px = m.pageX; py = m.pageY; };
    const drop = () => { handle.removeEventListener("pointermove", move); el.classList.remove("held"); };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("lostpointercapture", drop, { once: true });
  });
  handle.addEventListener("keydown", e => {
    const way = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (!way || e.target !== handle || !canDrag.matches || el.classList.contains("full")) return;
    e.preventDefault();
    raise(el);
    moveBy(...way);
  });
}
document.querySelectorAll(".sticker").forEach(s => { s.draggable = false; draggable(s); });

/* ---------- Window buttons ---------- */
const icon = {
  min: '<path d="M1 11h12v3H1z"/>',
  max: '<path d="M1 1h12v12H1z" fill="none" stroke="#231f20" stroke-width="2"/><path d="M1 1h12v3H1z"/>',
  no: '<path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="3"/>'
};
document.querySelectorAll(".window").forEach(win => {
  const name = win.dataset.name, bar = win.querySelector(".bar"), holder = win.parentElement;
  bar.insertAdjacentHTML("beforeend", `<span class="ctl">${[["min", "Minimise"], ["max", "Make bigger:"], ["no", "Close"]]
    .map(([k, word]) => `<button class="${k}" aria-label="${word} ${name}"><svg width="14" height="14" aria-hidden="true">${icon[k]}</svg></button>`).join("")}</span>`);
  const task = document.createElement("button");
  $("windows").append(task);

  const size = big => {
    holder.style.minHeight = big ? holder.offsetHeight + "px" : "";   // stops the page jumping
    win.classList.toggle("full", big);
    win.querySelector(".max").ariaLabel = `${big ? "Make smaller:" : "Make bigger:"} ${name}`;
  };
  const set = state => {
    if (state !== "open" && win.classList.contains("full")) size(false);
    win.classList.toggle("gone", state !== "open");
    task.dataset.s = state;
    task.textContent = state === "closed" ? `Open ${name}` : name;
    if (state === "open") raise(win);
  };
  const onScreen = () => {
    const r = win.getBoundingClientRect(), seen = Math.min(r.bottom, innerHeight - 70) - Math.max(r.top, 0);
    return seen > Math.min(r.height, innerHeight) * .4;
  };
  const visit = () => onScreen() || win.scrollIntoView({ block: "center", behavior: "smooth" });

  win.querySelector(".min").addEventListener("click", () => set("min"));
  win.querySelector(".no").addEventListener("click", () => set("closed"));
  win.querySelector(".max").addEventListener("click", () => size(!win.classList.contains("full")));
  task.addEventListener("click", () => {
    // an open window you can see is minimised; anything else is brought into view
    if (task.dataset.s === "open" && onScreen()) return set("min");
    set("open");
    visit();
  });
  win.addEventListener("pointerdown", () => raise(win));
  set("open");
  win.style.zIndex = "";
  bar.tabIndex = 0;
  bar.setAttribute("aria-label", `${name} window. Move it with the arrow keys.`);
  draggable(win, bar);
});
addEventListener("keydown", e => {
  if (e.key === "Escape" && !document.querySelector("dialog[open]")) document.querySelector(".window.full .max")?.click();
});

// Leave room for the bottom bar, however many rows it needs
new ResizeObserver(([bar]) => root.style.setProperty("--task", bar.target.offsetHeight + "px")).observe(document.querySelector(".taskbar"));

/* ---------- Water ripple on the fabric ---------- */
const still = matchMedia("(prefers-reduced-motion: reduce)");
function water(swatch, pattern) {
  const STEP = 1.5, WAVE = 30, SPEED = 17, PUSH = 2.7;   // ring width, wavelength, speed (px a second), strength
  let rings = [], power = 0, goal = 0, time = 0, last = 0, frame = 0;
  const build = (x, y) => {
    swatch.replaceChildren();
    rings = [];
    const far = Math.hypot(Math.max(x, 96 - x), Math.max(y, 116 - y)) + STEP;
    for (let r = far; r > 0; r -= STEP) {
      const ring = document.createElement("span"), cloth = document.createElement("b");
      ring.className = "ring";
      ring.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
      cloth.style.background = pattern;
      cloth.style.transformOrigin = `${x}px ${y}px`;
      ring.append(cloth);
      swatch.append(ring);
      rings.push([r - STEP / 2, ring, cloth]);
    }
  };
  const draw = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    power += (goal - power) * (1 - Math.exp(-dt * (goal ? 2.5 : 1.3)));
    const edge = time * SPEED * 2.2;                     // how far the first ring has travelled
    for (const [r, ring, cloth] of rings) {
      const reach = Math.max(0, Math.min(1, (edge - r) / WAVE)), fade = 1 - r / 210;
      ring.hidden = !reach;                              // still water: show the plain fabric
      const angle = (r - time * SPEED) / WAVE * Math.PI * 2, size = power * reach * fade;
      cloth.style.transform = `scale(${1 + Math.sin(angle) * PUSH * size / Math.max(r, 9)})`;
      const light = Math.cos(angle) * size;
      ring.style.setProperty("--glow", light > 0 ? "#fff" : "#000");
      ring.style.setProperty("--o", (light > 0 ? light * .38 : -light * .17).toFixed(3));
    }
    if (goal || power > .015) frame = requestAnimationFrame(draw);
    else { frame = 0; swatch.replaceChildren(); }
  };
  return {
    start(x = 48, y = 58) {
      if (still.matches) return;
      goal = 1;
      if (frame) return;
      build(x, y); power = .25; time = 0; last = performance.now();
      frame = requestAnimationFrame(draw);
    },
    stop() { goal = 0; }
  };
}
document.querySelectorAll(".project").forEach(card => {
  const swatch = card.querySelector("i"), ripple = water(swatch, PROJECTS[card.dataset.i].pattern);
  card.addEventListener("pointerenter", e => {
    const box = swatch.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    const inside = x > 0 && y > 0 && x < box.width && y < box.height;
    inside ? ripple.start(x, y) : ripple.start();
  });
  card.addEventListener("pointerleave", ripple.stop);
  card.addEventListener("focus", () => card.matches(":focus-visible") && ripple.start());
  card.addEventListener("blur", ripple.stop);
});
}
