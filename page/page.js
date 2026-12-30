import { inject } from "@vercel/analytics";

inject();

const film = document.querySelector(".film video");
if (film) runFilm(film, document.querySelector(".film button"));

const count = document.querySelector(".count");
if (count) showCount(count);

/** The film plays by itself, silent, while it is on screen. Not with Reduce Motion or
 *  Save-Data, and not if the phone refuses (Low Power Mode): then the picture stays,
 *  with a play button on it. Without this script, the browser's own controls do it. */
function runFilm(film, button) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let wanted = !calm.matches && !navigator.connection?.saveData;
  let seen = false;

  const update = () => {
    button.setAttribute("aria-label", wanted ? button.dataset.pause : button.dataset.play);
    button.classList.toggle("playing", wanted);
    if (!wanted || !seen) return film.pause();
    film.play().catch((error) => {
      if (error.name !== "NotAllowedError") return; // paused again before it started
      wanted = false;
      update();
    });
  };

  film.controls = false;
  film.muted = true;
  button.hidden = false;
  button.addEventListener("click", () => {
    wanted = !wanted;
    update();
  });
  calm.addEventListener("change", () => {
    if (calm.matches) wanted = false;
    update();
  });
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    update();
  }).observe(film);
  update();
}

/** How many real bricks were donated. No answer, or a strange one: the section says
 *  what it has to say without a number. */
async function showCount(box) {
  try {
    const answer = await fetch(box.dataset.from, { credentials: "omit", signal: AbortSignal.timeout(10000) });
    const { sold, total } = await answer.json();
    if (!answer.ok || !(sold > 0) || !(total > 0)) return;

    const lang = document.documentElement.lang;
    const say = (n) => Math.round(n).toLocaleString(lang === "ro" ? "ro-RO" : "en-GB", { useGrouping: "always" });
    const words = JSON.parse(box.dataset.words)[new Intl.PluralRules(lang).select(sold)];
    const [sum, key] = box.children;
    sum.textContent = words.replace("{n}", say(sold));
    key.textContent = key.dataset.text.replace("{each}", say(total / WALL)).replace("{total}", say(total));
    sum.after(wall(Math.max(1, Math.floor((sold / total) * WALL))));
    box.hidden = false;
  } catch {
    // offline, blocked, too slow
  }
}

const LONG = 13; // bricks in a full row; the rows between have one less, set half a brick in
const ROWS = 10;
const WALL = (ROWS / 2) * (2 * LONG - 1);

/** A wall of 125 bricks, laid from the bottom left, the first `gold` of them donated. */
function wall(gold) {
  const draw = (name, set, inside = []) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(set)) node.setAttribute(key, value);
    node.append(...inside);
    return node;
  };
  const bricks = [];
  for (let row = ROWS - 1; row >= 0; row--) {
    const short = row % 2;
    for (let i = 0; i < LONG - short; i++) {
      const donated = bricks.length < gold;
      bricks.push(draw("rect", { x: 1 + i * 30 + short * 15, y: 1 + row * 15, width: 28, height: 13, rx: 2, class: donated ? "gold" : "empty" }));
    }
  }
  return draw("svg", { viewBox: `0 0 ${LONG * 30} ${ROWS * 15}`, "aria-hidden": "true" }, bricks);
}
