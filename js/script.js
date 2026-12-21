(function () {
  const CLUES = {
    1:  ["Lupe", "Die Adresse: „bl0ckwelt“ mit einer 0 statt o!"],
    2:  ["Lupe", "Das Schloss heißt nicht „sicher“. Fake-Seiten haben es auch."],
    3:  ["Wie?", "GROSSBUCHSTABEN und „!!!“ – die Seite will dir Angst machen."],
    4:  ["Wer?", "„Admin123“ ist kein echter Name. Wer hat das geschrieben?"],
    5:  ["Wann?", "Das Datum ist von 2019 – aber es heißt „morgen“?"],
    6:  ["Woher?", "„Ein Freund von meinem Cousin“ ist keine echte Quelle."],
    7:  ["Wie?", "Rechtschreibfehler: „Die Spiel“, „Spieller“, „imer“."],
    8:  ["Lupe", "Der Countdown macht Zeitdruck, damit du nicht nachdenkst."],
    9:  ["Warum?", "Die Seite will dein Passwort. Das gibst du NIE ein!"],
    10: ["Warum?", "„Du hast gewonnen!“ – zu gut, um wahr zu sein."],
    11: ["Lupe", "Gratis-Münzen-Programm: Downloads können Schadsoftware sein."],
    12: ["Kettenbrief", "„Teile mit 10 Freunden, sonst …“ ist ein Kettenbrief. Nicht weiterleiten!"],
    13: ["Wie?", "1.000.000 Likes und alle Kommentare gleich: gekauft oder Fake."],
    14: ["Wer?", "Eine Nachrichten-Seite ohne Impressum und ohne Kontakt? Wer steckt dahinter? Vorsicht!"],
    15: ["Cookies", "Nur „Alle akzeptieren“ – wo ist „Ablehnen“?"]
  };
  const TOTAL = Object.keys(CLUES).length;
  const found = new Set();
  let listOpen = false;

  // pixel-art scene (a sad block world)
  const px = "777777777777 7777y7777777 777777777777 777bbbbbb777 77bkbbbbkb77 77bbbkkbbb77 gggggggggggg dddddddddddd".split(" ");
  const pal = { "7": "#7EC8FF", y: "#FFE14D", b: "#F3B37A", k: "#463832", g: "#3DBE4A", d: "#8A5A2B" };
  const pixel = document.getElementById("pixel");
  px.join("").split("").forEach(c => { const i = document.createElement("i"); i.style.background = pal[c] || "#7EC8FF"; pixel.appendChild(i); });

  // markers + tips
  document.querySelectorAll(".clue").forEach(el => {
    const n = el.dataset.clue;
    const m = document.createElement("span"); m.className = "mark"; m.textContent = n; m.setAttribute("aria-hidden", "true");
    const t = document.createElement("span"); t.className = "tip"; t.textContent = CLUES[n][1];
    el.appendChild(m); el.appendChild(t);
  });

  // answer list
  const list = document.getElementById("list");
  Object.entries(CLUES).forEach(([n, [w, text]]) => {
    const li = document.createElement("li");
    li.dataset.clue = n; li.tabIndex = 0; li.className = "hiddenText";
    li.innerHTML = '<span class="n">' + n + '</span><span><span class="w"></span><span class="t"></span></span>';
    li.querySelector(".w").textContent = w; li.querySelector(".t").textContent = text;
    list.appendChild(li);
  });

  function render() {
    document.querySelectorAll(".clue").forEach(el => el.classList.toggle("found", found.has(el.dataset.clue)));
    list.querySelectorAll("li").forEach(li => {
      const done = found.has(li.dataset.clue);
      li.classList.toggle("done", done);
      li.classList.toggle("hiddenText", !done && !listOpen);
    });
    document.getElementById("count").textContent = found.size + " / " + TOTAL + " gefunden";
    document.getElementById("btnList").textContent = listOpen ? "Lösungen verbergen" : "Lösungen einblenden";
  }
  function reveal(n) {
    const el = document.querySelector('.clue[data-clue="' + n + '"]');
    document.querySelectorAll(".clue.show-tip").forEach(x => { if (x !== el) x.classList.remove("show-tip"); });
    if (found.has(n)) { el.classList.toggle("show-tip"); }
    else { found.add(n); el.classList.add("show-tip"); }
    render();
  }
  document.getElementById("browser").addEventListener("click", e => {
    const el = e.target.closest(".clue"); if (!el) return;
    e.preventDefault(); reveal(el.dataset.clue);
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.clue) {
      e.preventDefault(); reveal(document.activeElement.dataset.clue);
    }
  });
  list.addEventListener("click", e => { const li = e.target.closest("li"); if (li) reveal(li.dataset.clue); });
  document.getElementById("loginForm").addEventListener("submit", e => e.preventDefault());
  document.getElementById("btnAll").onclick = () => { Object.keys(CLUES).forEach(n => found.add(n)); document.querySelectorAll(".show-tip").forEach(x => x.classList.remove("show-tip")); render(); };
  document.getElementById("btnList").onclick = () => { listOpen = !listOpen; render(); };
  document.getElementById("btnReset").onclick = () => { found.clear(); listOpen = false; document.querySelectorAll(".show-tip").forEach(x => x.classList.remove("show-tip")); render(); };

  // countdown that never really ends (that's the trick)
  let sec = 599; const timer = document.getElementById("timer");
  setInterval(() => { sec = sec > 0 ? sec - 1 : 599; timer.textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0"); }, 1000);

  render();
})();
