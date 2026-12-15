window.MajsterSamouczek = {
  teksty: {
    "dach-plaski": `
      <strong style="color:#b4f02e;">📐 Jak narysować szkic — DACH PŁASKI / TARAS:</strong><br>
      <pre style="background:#121417; padding:8px; border-radius:8px; color:#9ca3af; font-size:10px; overflow-x:auto; margin:6px 0;">
   +-------- 12m (A) --------+

   |  [X]               (O)  |
  8m (A)   +--- 4m (S) ---+  | 8m (A)

   |       |   BUDYNEK    |  |
   +-------+              +--+</pre>
      • <strong>Wymiary:</strong> wpisuj przy bokach z literą <b>m</b> (np. <code>12m</code>, <code>8m</code>). Przy kształcie L lub U podaj wymiary zewnętrzne oraz wcięcia.<br>
      • <strong>(A)</strong> przy linii = <b>Attyka</b> (murek ogniowy) &nbsp;|&nbsp; <strong>(S)</strong> = <b>Ściana budynku</b> (wywinięcie izolacji).<br>
      • <strong>[X]</strong> = <b>Komin / wyłaz</b> &nbsp;|&nbsp; <strong>(O)</strong> = <b>Wpust dachowy / lej / rzygacz</b>.
    `,
    "dach-skosny": `
      <strong style="color:#b4f02e;">📐 Jak narysować szkic — DACH SKOŚNY:</strong><br>
      <pre style="background:#121417; padding:8px; border-radius:8px; color:#9ca3af; font-size:10px; overflow-x:auto; margin:6px 0;">
   +--------- 12m (R) ---------+

   |   35° ↓     [X]           |
  10m (W) ======= (K) ======= 10m (W)

   |   35° ↑           [O]     |
   +--------- 12m (R) ---------+</pre>
      • <strong>Obrys:</strong> narysuj rzut dachu z okapami (w <b>m</b>) oraz wpisz <strong>35° →</strong> (kąt i kierunek spadku).<br>
      • <strong>(R)</strong> = <b>Okap / Rynna</b> &nbsp;|&nbsp; <strong>(K)</strong> = <b>Kalenica / grzbiet</b> &nbsp;|&nbsp; <strong>(W)</strong> = <b>Szczyt / wiatrownica</b>.<br>
      • <strong>[X]</strong> = <b>Komin</b> &nbsp;|&nbsp; <strong>[O]</strong> = <b>Okno dachowe / wyłaz</b>.
    `,
    "elewacje": `
      <strong style="color:#b4f02e;">📐 Jak narysować szkic — ELEWACJE:</strong><br>
      <pre style="background:#121417; padding:8px; border-radius:8px; color:#9ca3af; font-size:10px; overflow-x:auto; margin:6px 0;">
          /\\  szczyt h=2,2m
   +----12m x 3m----+  (styro 20cm)

   | [O 1,5x1,5] [L]|
   +--- C h=0,5m ---+</pre>
      • <strong>Ściana:</strong> wpisz szerokość × wysokość (np. <code>12m x 3m</code>); szczyt trójkątny opisz <code>h=2,2m</code>.<br>
      • <strong>C h=0,5m</strong> u dołu = <b>Cokół</b> &nbsp;|&nbsp; <strong>[O 1,5x1,5]</strong> = <b>Okno / drzwi</b> (AI policzy m², glify i parapety).<br>
      • <strong>[L 8m2]</strong> = <b>Okładzina drewnopodobna / lamele</b>.
    `,
    "wykonczenia": `
      <strong style="color:#b4f02e;">📐 Jak narysować szkic — WYKOŃCZENIA WNĘTRZ:</strong><br>
      <pre style="background:#121417; padding:8px; border-radius:8px; color:#9ca3af; font-size:10px; overflow-x:auto; margin:6px 0;">
   +------ 5,4m ------+   H=2,7m

   |   [P 12m2]       |
  4,2m   ---(GK 3m)   | 4,2m
   +------------------+   (Sufit GK)</pre>
      • <strong>Pokój:</strong> wpisz długość × szerokość w <b>m</b> oraz wysokość <code>H=2,7m</code>.<br>
      • <strong>(GK 3m)</strong> = <b>Ścianka działowa G-K</b> &nbsp;|&nbsp; <strong>[P 12m2]</strong> = <b>Płytki / gres</b> w m².
    `,
    "budowa": `
      <strong style="color:#b4f02e;">📐 Jak narysować szkic — BUDOWA DOMU:</strong><br>
      <pre style="background:#121417; padding:8px; border-radius:8px; color:#9ca3af; font-size:10px; overflow-x:auto; margin:6px 0;">
   +=== 12m (SN) ===+   H=2,8m
   ||   [O 1,5m]   ||   Strop 16cm
  10m  ---(SD 8m)  ||
   +================+</pre>
      • <strong>Obrys:</strong> wymiary zewnętrzne w <b>m</b> + wysokość <code>H=2,8m</code>.<br>
      • <strong>(SN)</strong> = <b>Ściany nośne</b> &nbsp;|&nbsp; <strong>(SD 8m)</strong> = <b>Ściany działowe</b> &nbsp;|&nbsp; <strong>[O 1,5m]</strong> = <b>Otwór (nadproże)</b>.
    `,
  },

    inicjalizuj() {
    const aiStatus = document.getElementById("ai-status");
    if (!aiStatus) return;

    const kontener = aiStatus.closest("section");
    const pasek = document.createElement("div");
    pasek.style.marginTop = "12px";
    pasek.innerHTML = `
      <button type="button" onclick="window.MajsterSamouczek.przelacz()" style="padding:10px 14px; font-size:13px; background:#1b1f26; color:#b4f02e; border:1px solid #b4f02e; width:100%;">
        ❓ Jak narysować szkic odręczny dla tego działu?
      </button>
      <div id="box-samouczek-ai" class="hidden" style="margin-top:10px; padding:14px; background:#0a0a0a; border:1px solid #b4f02e; border-radius:14px; font-size:14px; line-height:1.65; color:#e5e7eb;"></div>
    `;
    kontener.appendChild(pasek);
    this.odswiez();
  },

  przelacz() {
    this.odswiez();
    const box = document.getElementById("box-samouczek-ai");
    box.classList.toggle("hidden");
    box.querySelectorAll("pre").forEach((el) => {
      el.style.fontSize = "13px";
      el.style.padding = "12px";
      el.style.color = "#ffffff";
      el.style.lineHeight = "1.4";
    });
  },

  odswiez() {
    const box = document.getElementById("box-samouczek-ai");
    if (!box) return;
    const dzial = StanAplikacji.aktywnyModulId || "dach-plaski";
    box.innerHTML = this.teksty[dzial] || this.teksty["dach-plaski"];
    box.querySelectorAll("pre").forEach((el) => {
      el.style.fontSize = "13px";
      el.style.padding = "12px";
      el.style.color = "#ffffff";
      el.style.lineHeight = "1.4";
    });
  },
};


window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    window.MajsterSamouczek.inicjalizuj();
    const staryWybor = window.wybierzModul;
    window.wybierzModul = function (id) {
      staryWybor(id);
      window.MajsterSamouczek.odswiez();
    };
  }, 250);
});
