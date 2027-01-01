const $ = id => document.getElementById(id);

// Draw the collection from projects.js
$("collection").innerHTML = PROJECTS.map((p, i) => `
  <button class="project" data-i="${i}" aria-haspopup="dialog">
    <i style="background: ${p.pattern}"></i>
    <span><strong>${p.name}</strong>${p.line}</span>
  </button>`).join("");

// Open the player with only the project that was clicked
$("collection").addEventListener("click", e => {
  const button = e.target.closest(".project");
  if (!button) return;
  const p = PROJECTS[button.dataset.i];
  $("player").innerHTML = `
    <div class="bar"><h2 id="player-name">${p.name}</h2><button class="close" aria-label="Close">×</button></div>
    <div class="screen"><img src="${p.image}" alt="${p.alt}"></div>
    <div class="about">
      <div><p class="line">${p.line}</p><p>${p.text}</p></div>
      <div class="facts">
        ${p.facts.map(([number, meaning]) => `<div><b>${number}</b><br>${meaning}</div>`).join("")}
        <div><strong>Built with</strong> ${p.stack}</div>
      </div>
    </div>
    <div class="controls">
      <ol class="flow" aria-label="How it works">${p.flow.map(step => `<li>${step}</li>`).join("")}</ol>
      <div class="links">
        ${p.live ? `<a href="${p.live}">Live site</a>` : ""}
        <a href="${p.code}">View code</a>
      </div>
    </div>`;
  $("player").showModal();
});

// Project names in About me open the same window
document.querySelectorAll("[data-open]").forEach(word => word.addEventListener("click", () =>
  $("collection").children[PROJECTS.findIndex(p => p.name === word.dataset.open)].click()));

$("open-resume").addEventListener("click", () => $("resume").showModal());

// Close with the X or a click outside the window (Esc already works)
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => {
  if (e.target === d || e.target.closest(".close")) d.close();
}));
