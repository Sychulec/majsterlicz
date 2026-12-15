window.MajsterAI = {
  inicjalizuj() {
    const sekcja = document.createElement("section");
    sekcja.className = "space-y-3";
    sekcja.innerHTML = `
      <div class="flex justify-between items-center">
        <h3 style="margin:0; border:0;">📷 Wgraj rzut projektu (Zdjęcie / PDF zrzut)</h3>
        <span style="font-size:12px; color:#b4f02e;">Odczyt AI + Podgląd</span>
      </div>
      <div class="grid grid-cols-2" style="align-items:center;">
        <div>
          <input id="ai-plik-rzut" type="file" accept="image/*" onchange="window.MajsterAI.pokazPodglad(event)" style="background:#0a0a0a; padding:8px; border-radius:10px; border:1px dashed #b4f02e; width:100%;" />
          <p style="font-size:11px; margin-top:6px;">Wgraj zdjęcie rzutu dachu, elewacji lub mieszkania. AI odczyta wymiary i wpisze je do kalkulatora.</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button id="btn-ai-analizuj" onclick="window.MajsterAI.analizujRzutAI()" class="bg-lime-400" disabled style="opacity:0.5;">
            Odczytaj wymiary z rzutu przez AI (1 kredyt)
          </button>
          <span id="ai-status" style="font-size:12px; color:#b4f02e;"></span>
        </div>
      </div>
      <div id="ai-podglad-kontener" class="hidden" style="margin-top:10px; text-align:center;">
        <img id="ai-podglad-img" style="max-height:320px; max-width:100%; border-radius:12px; border:1px solid #333; margin:0 auto;" />
      </div>
    `;

    const kontenerModulu = document.getElementById("kontener-modulu");
    kontenerModulu.parentNode.insertBefore(sekcja, kontenerModulu);
  },

  obrazBase64: null,

  pokazPodglad(event) {
    const plik = event.target.files[0];
    if (!plik) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.obrazBase64 = e.target.result;
      const img = document.getElementById("ai-podglad-img");
      img.src = this.obrazBase64;
      document.getElementById("ai-podglad-kontener").classList.remove("hidden");

      const btn = document.getElementById("btn-ai-analizuj");
      btn.disabled = false;
      btn.style.opacity = "1";
      document.getElementById("ai-status").textContent = "Rzut wczytany! Kliknij przycisk powyżej, aby AI odczytało wymiary.";
    };
    reader.readAsDataURL(plik);
  },

  ustawPole(id, wartosc) {
    const el = document.getElementById(id);
    if (el && wartosc !== undefined && wartosc !== null) {
      el.value = wartosc;
    }
  },

  async analizujRzutAI() {
    if (!this.obrazBase64) return;
    if (StanAplikacji.kredyty <= 0) {
      alert("Brak kredytów! Doładuj konto BLIK-iem lub wpisz kod START14.");
      return;
    }

    const statusEl = document.getElementById("ai-status");
    const btn = document.getElementById("btn-ai-analizuj");
    statusEl.textContent = "Analizuję rysunek techniczny...";
    btn.disabled = true;

    try {
      const res = await fetch("/api/odczytaj-rzut", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          obraz: this.obrazBase64,
          aktywnyModul: StanAplikacji.aktywnyModulId,
        }),
      });

      const dane = await res.json();
      if (!res.ok) throw new Error(dane.error || "Błąd połączenia z serwerem AI");

      StanAplikacji.kredyty -= 1;
      localStorage.setItem("majsterlicz_kredyty_v1", StanAplikacji.kredyty);
      odswiezSaldoUI();

      // Bezpiecznik zamiany cm na metry
      if (dane.dlugosc && dane.dlugosc > 100) dane.dlugosc = Number((dane.dlugosc / 100).toFixed(2));
      if (dane.szerokosc && dane.szerokosc > 100) dane.szerokosc = Number((dane.szerokosc / 100).toFixed(2));
      if (dane.attykaMb && dane.attykaMb > 250) dane.attykaMb = Number((dane.attykaMb / 100).toFixed(2));
      if (dane.okapyMb && dane.okapyMb > 250) dane.okapyMb = Number((dane.okapyMb / 100).toFixed(2));

      const celModul = dane.modul || dane.typDachu;
      if (celModul && window.MajsterModuly[celModul]) {
        wybierzModul(celModul);
      }

      const id = StanAplikacji.aktywnyModulId;

      if (id === "dach-plaski") {
        let dl = dane.dlugosc || 0;
        let sz = dane.szerokosc || 0;
        if (dane.powierzchniaRzutu && dl > 0) {
          sz = Number((dane.powierzchniaRzutu / dl).toFixed(2));
        }
        if (dl > 0) this.ustawPole("u-w-dach-plaski-dl", dl);
        if (sz > 0) this.ustawPole("u-w-dach-plaski-sz", sz);
        this.ustawPole("u-w-dach-plaski-attyka", dane.attykaMb ?? 0);
        this.ustawPole("u-w-dach-plaski-sciana", dane.scianaMb ?? 0);
        this.ustawPole("u-w-dach-plaski-kominy", dane.liczbaKominow ?? 0);
        this.ustawPole("u-w-dach-plaski-kominM2", dane.powKominow ?? 0);
        this.ustawPole("u-w-dach-plaski-leje", dane.leje ?? 1);
      } else if (id === "dach-skosny") {
        if (dane.powierzchniaRzutu) this.ustawPole("u-w-dach-skosny-rzut", dane.powierzchniaRzutu);
        if (dane.katNachylenia) {
          this.ustawPole("u-s-dach-skosny-kat", dane.katNachylenia);
          const txt = document.getElementById("u-stxt-dach-skosny-kat");
          if (txt) txt.textContent = dane.katNachylenia + "°";
        }
        this.ustawPole("u-w-dach-skosny-okapy", dane.okapyMb ?? 0);
        this.ustawPole("u-w-dach-skosny-kalenice", dane.kaleniceMb ?? 0);
        this.ustawPole("u-w-dach-skosny-kosze", dane.koszeMb ?? 0);
        this.ustawPole("u-w-dach-skosny-kominy", dane.liczbaKominow ?? 0);
      } else if (id === "elewacje") {
        if (dane.scianyM2) this.ustawPole("u-w-elewacje-sciany", dane.scianyM2);
        this.ustawPole("u-w-elewacje-okna", dane.oknaM2 ?? 0);
        this.ustawPole("u-w-elewacje-glify", dane.glifyMb ?? 0);
        this.ustawPole("u-w-elewacje-narozniki", dane.naroznikiMb ?? 0);
        this.ustawPole("u-w-elewacje-start", dane.startMb ?? 0);
        this.ustawPole("u-w-elewacje-cokol", dane.cokolM2 ?? 0);
        this.ustawPole("u-w-elewacje-parapety", dane.parapetyMb ?? 0);
        this.ustawPole("u-w-elewacje-lamele", dane.lameleM2 ?? 0);
        if (dane.gruboscStyroCm) {
          this.ustawPole("u-s-elewacje-styro", dane.gruboscStyroCm);
          const txt = document.getElementById("u-stxt-elewacje-styro");
          if (txt) txt.textContent = dane.gruboscStyroCm + " cm";
        }
      } else if (id === "wykonczenia") {
        if (dane.powierzchniaPokojuM2) {
          this.ustawPole("u-w-wykonczenia-gkSufit", dane.powierzchniaPokojuM2);
          this.ustawPole("u-w-wykonczenia-panele", dane.powierzchniaPokojuM2);
        }
        if (dane.obwodPokojuMb) this.ustawPole("u-w-wykonczenia-listwy", dane.obwodPokojuMb);
      } else if (id === "budowa") {
        if (dane.lawyMb) this.ustawPole("u-w-budowa-lawy", dane.lawyMb);
        if (dane.scianyM2) this.ustawPole("u-w-budowa-nosne", dane.scianyM2);
        if (dane.oknaM2) this.ustawPole("u-w-budowa-otwory", dane.oknaM2);
        if (dane.powierzchniaRzutu) this.ustawPole("u-w-budowa-strop", dane.powierzchniaRzutu);
      }

      przeliczAktywnyModul();
      statusEl.textContent = "Gotowe! Wymiary z rzutu wpisane — sprawdź je poniżej przed pobraniem PDF.";
    } catch (err) {
      statusEl.textContent = "Błąd AI: " + err.message;
    } finally {
      btn.disabled = false;
    }
  },
};

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => window.MajsterAI.inicjalizuj(), 100);
});
