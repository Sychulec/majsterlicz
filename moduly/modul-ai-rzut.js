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
          <p style="font-size:11px; margin-top:6px;">Wgraj zdjęcie rzutu dachu lub tarasu z telefonu. AI odczyta wymiary i wpisze je do kalkulatora.</p>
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

      // Bezpiecznik: zamiana cm na metry
      if (dane.dlugosc && dane.dlugosc > 100) dane.dlugosc = Number((dane.dlugosc / 100).toFixed(2));
      if (dane.szerokosc && dane.szerokosc > 100) dane.szerokosc = Number((dane.szerokosc / 100).toFixed(2));
      if (dane.attykaMb && dane.attykaMb > 250) dane.attykaMb = Number((dane.attykaMb / 100).toFixed(2));
      if (dane.okapyMb && dane.okapyMb > 250) dane.okapyMb = Number((dane.okapyMb / 100).toFixed(2));

      if (dane.typDachu && window.MajsterModuly[dane.typDachu]) {
        wybierzModul(dane.typDachu);
      }

      if (StanAplikacji.aktywnyModulId === "dach-plaski") {
        // Zerujemy stare dane z przykładu tarasu
        document.getElementById("dp-attyka-mb").value = dane.attykaMb ?? 0;
        document.getElementById("dp-sciana-mb").value = dane.scianaMb ?? 0;
        document.getElementById("dp-komin-szt").value = dane.liczbaKominow ?? 0;
        document.getElementById("dp-komin-m2").value = dane.powKominow ?? 0;
        document.getElementById("dp-leje").value = dane.leje ?? 1;

        let dl = dane.dlugosc || 0;
        let sz = dane.szerokosc || 0;
        // Jeśli kształt jest nieregularny i AI podało powierzchnię rzutu, dopasowujemy zastępczą szerokość
        if (dane.powierzchniaRzutu && dl > 0) {
          sz = Number((dane.powierzchniaRzutu / dl).toFixed(2));
        }
        if (dl > 0) document.getElementById("dp-dl").value = dl;
        if (sz > 0) document.getElementById("dp-sz").value = sz;
      } else if (StanAplikacji.aktywnyModulId === "dach-skosny") {
        if (dane.powierzchniaRzutu) document.getElementById("ds-rzut-m2").value = dane.powierzchniaRzutu;
        if (dane.katNachylenia) {
          document.getElementById("ds-kat").value = dane.katNachylenia;
          document.getElementById("ds-kat-txt").textContent = dane.katNachylenia + "°";
        }
        document.getElementById("ds-okapy-mb").value = dane.okapyMb ?? 0;
        document.getElementById("ds-kalenice-mb").value = dane.kaleniceMb ?? 0;
        document.getElementById("ds-kosze-mb").value = dane.koszeMb ?? 0;
        document.getElementById("ds-kominy").value = dane.liczbaKominow ?? 0;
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
