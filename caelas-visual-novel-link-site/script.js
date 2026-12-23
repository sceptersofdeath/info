const overlay = document.getElementById("link-overlay");
const sr = document.getElementById("screen-reader-copy");
const advance = document.getElementById("advance");
const close = document.getElementById("close-overlay");

const dialogue = [
  "Caela: Welcome to my link site! Feel free to take a look around. ♡",
  "Caela: I’ve gathered a few places I like to visit here. Maybe you’ll find something interesting, too.",
  "Caela: Choose one of the menu options whenever you’re ready. ✧"
];
let step = 0;

function choose(section) {
  overlay.hidden = section !== "links";
  const copy = {
    links: "Caela: Here are a few places to visit. Choose a destination and have fun! ♡",
    about: "Caela: A little corner of the internet, made with nostalgia and love for visual novels. ♡",
    contact: "Caela: Add your preferred email or social contact link in index.html. ✧"
  };
  sr.textContent = copy[section];
}

document.querySelectorAll(".menu-hit").forEach(button => {
  button.addEventListener("click", () => choose(button.dataset.section));
});
advance.addEventListener("click", () => {
  step = (step + 1) % dialogue.length;
  sr.textContent = dialogue[step];
});
close.addEventListener("click", () => { overlay.hidden = true; });
