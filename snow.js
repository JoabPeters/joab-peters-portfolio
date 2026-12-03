(() => {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || document.getElementById("jp-snowfall")) return;

  const style = document.createElement("style");
  style.id = "jp-snowfall-style";
  style.textContent = `
    #jp-snowfall{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9998;contain:strict}
    #jp-snowfall .snowflake{position:absolute;top:-12vh;left:var(--x);width:var(--size);height:var(--size);border-radius:50%;background:rgba(255,255,255,var(--alpha));box-shadow:0 0 5px rgba(220,240,255,.55),0 0 11px rgba(210,232,255,.25);opacity:0;will-change:transform;animation:jp-snow-fall var(--duration) linear var(--delay) infinite}
    #jp-snowfall .snowflake::after{content:"";position:absolute;inset:-1px;border-radius:50%;background:inherit;filter:blur(1.5px);opacity:.65}
    @keyframes jp-snow-fall{0%{transform:translate3d(0,-8vh,0) rotate(0deg);opacity:0}7%{opacity:var(--alpha)}45%{transform:translate3d(var(--drift),48vh,0) rotate(160deg)}90%{opacity:var(--alpha)}100%{transform:translate3d(calc(var(--drift)*-.35),112vh,0) rotate(340deg);opacity:0}}
    @media(max-width:600px){#jp-snowfall .snowflake{box-shadow:0 0 4px rgba(220,240,255,.6)}}
    @media(prefers-reduced-motion:reduce){#jp-snowfall{display:none!important}}
  `;
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.id = "jp-snowfall";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const count = window.matchMedia("(max-width: 600px)").matches ? 48 : 88;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("i");
    flake.className = "snowflake";
    const size = (2 + Math.random() * 4.2).toFixed(1);
    const alpha = (0.48 + Math.random() * 0.48).toFixed(2);
    const duration = (9 + Math.random() * 13).toFixed(2);
    const delay = (-Math.random() * 22).toFixed(2);
    const drift = (-42 + Math.random() * 84).toFixed(1) + "px";
    flake.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
    flake.style.setProperty("--size", size + "px");
    flake.style.setProperty("--alpha", alpha);
    flake.style.setProperty("--duration", duration + "s");
    flake.style.setProperty("--delay", delay + "s");
    flake.style.setProperty("--drift", drift);
    layer.appendChild(flake);
  }
})();