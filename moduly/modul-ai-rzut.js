window.MajsterAI = {
  inicjalizuj() {
    const sekcja = document.createElement("section");
    sekcja.className = "space-y-3";
    sekcja.innerHTML = `
      <div class="flex justify-between items-center">
        <h3 style="margin:0; border:0;">📷 Wgraj rzut projektu (Zdjęcie / PDF zrzut)</h3>
        <span style="font-size:12px; color:#a3e635;">Odczyt AI + Podgląd</span>
      </div>
      <div class="grid grid-cols-2" style="align-items:center;">
        <div>
          <input id="ai-plik-rzut" type="file" accept="image/*" onchange="window.MajsterAI.pokazPodglad(event)" style="background:#0a0a0a; padding:8px; border-radius:10px; border:1px dashed #a3e635; width:100%;" />
          <p style="font-size:11px; margin-top:6px;">Wgraj zdjęcie rzutu dachu lub tarasu z telefonu. AI odczyta wymiary i wpisze je do kalkulatora.</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button id="btn-ai-analizuj" onclick="window.MajsterAI.analizujRzutAI()" class="bg-lime-400" disabled style="opacity:0.5;">
            Odczytaj wymiary z rzutu przez AI (1 kredyt)
          </button>
          <span id="ai-status" style="font-size:12px; color:#a3e635;"></span>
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

      if (!res.ok) throw new Error("Brak połączenia z serwerem AI");
      const dane = await res.json();

            statusEl.textContent = "Błąd AI: " + err.message;

      StanAplikacji.kredyty -= 1;
      localStorage.setItem("majsterlicz_kredyty_v1", StanAplikacji.kredyty);
      odswiezSaldoUI();

      // Wpisanie odczytanych wymiarów do aktywnego formularza
      if (StanAplikacji.aktywnyModulId === "dach-plaski") {
        if (dane.dlugosc) document.getElementById("dp-dl").value = dane.dlugosc;
        if (dane.szerokosc) document.getElementById("dp-sz").value = dane.szerokosc;
        if (dane.attykaMb) document.getElementById("dp-attyka-mb").value = dane.attykaMb;
        if (dane.scianaMb) document.getElementById("dp-sciana-mb").value = dane.scianaMb;
        if (dane.leje) document.getElementById("dp-leje").value = dane.leje;
      } else if (StanAplikacji.aktywnyModulId === "dach-skosny") {
        if (dane.powierzchniaRzutu) document.getElementById("ds-rzut-m2").value = dane.powierzchniaRzutu;
        if (dane.katNachylenia) {
          document.getElementById("ds-kat").value = dane.katNachylenia;
          document.getElementById("ds-kat-txt").textContent = dane.katNachylenia + "°";
        }
        if (dane.okapyMb) document.getElementById("ds-okapy-mb").value = dane.okapyMb;
        if (dane.kaleniceMb) document.getElementById("ds-kalenice-mb").value = dane.kaleniceMb;
        if (dane.koszeMb) document.getElementById("ds-kosze-mb").value = dane.koszeMb;
      }

      przeliczAktywnyModul();
      statusEl.textContent = "Gotowe! Wymiary z rzutu wpisane — sprawdź je poniżej przed pobraniem PDF.";
    } catch (err) {
      statusEl.textContent = "Podgląd rzutu aktywny (aby włączyć automatyczny odczyt AI, dodaj klucz API na Railway).";
    } finally {
      btn.disabled = false;
    }
  },
};

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => window.MajsterAI.inicjalizuj(), 100);
});
