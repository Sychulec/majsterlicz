const StanAplikacji = {
  aktywnyModulId: null,
  trybZMaterialem: false,
  kredyty: 2,
  wlasnePozycje: [],
  zapisanyCennik: {},
};

function inicjalizujStan() {
  const cennikLS = localStorage.getItem("majsterlicz_cennik_v1");
  if (cennikLS) StanAplikacji.zapisanyCennik = JSON.parse(cennikLS);

  const firmaLS = localStorage.getItem("majsterlicz_firma_v1");
  if (firmaLS) {
    const f = JSON.parse(firmaLS);
    document.getElementById("firma-nazwa").value = f.nazwa || "";
    document.getElementById("firma-tel").value = f.tel || "";
  }

  const kredytyLS = localStorage.getItem("majsterlicz_kredyty_v1");
  if (kredytyLS !== null) {
    StanAplikacji.kredyty = Number(kredytyLS);
  }
  odswiezSaldoUI();
}

function odswiezSaldoUI() {
  const el = document.getElementById("saldo-kredytow");
  el.textContent = `Saldo: ${StanAplikacji.kredyty} ${
    StanAplikacji.kredyty === 1 ? "kredyt" : "kredyty"
  }`;
  if (StanAplikacji.kredyty <= 1) {
    el.className =
      "px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300 text-sm font-bold";
  } else {
    el.className =
      "px-3 py-1.5 rounded-xl bg-lime-400/15 border border-lime-400/40 text-lime-400 text-sm font-bold";
  }
}

function ustawTryb(zMaterialem) {
  StanAplikacji.trybZMaterialem = zMaterialem;
  const btnRob = document.getElementById("btn-tryb-robocizna");
  const btnKom = document.getElementById("btn-tryb-kompleks");
  const poleMat = document.getElementById("pole-material-hurtownia");

  if (!zMaterialem) {
    btnRob.className = "flex-1 py-2.5 px-3 rounded-xl font-bold text-sm bg-lime-400 text-neutral-950";
    btnKom.className = "flex-1 py-2.5 px-3 rounded-xl font-bold text-sm bg-neutral-950 text-neutral-300 border border-neutral-800";
    poleMat.classList.add("hidden");
  } else {
    btnKom.className = "flex-1 py-2.5 px-3 rounded-xl font-bold text-sm bg-lime-400 text-neutral-950";
    btnRob.className = "flex-1 py-2.5 px-3 rounded-xl font-bold text-sm bg-neutral-950 text-neutral-300 border border-neutral-800";
    poleMat.classList.remove("hidden");
  }
  przeliczAktywnyModul();
}

function renderujKafelkiModulow() {
  const nav = document.getElementById("lista-modulow");
  nav.innerHTML = "";
  const klucze = Object.keys(window.MajsterModuly);

  klucze.forEach((id) => {
    const mod = window.MajsterModuly[id];
    const aktywny = id === StanAplikacji.aktywnyModulId;
    const btn = document.createElement("button");
    btn.className = aktywny
      ? "p-4 rounded-2xl border text-left font-bold bg-lime-400 text-neutral-950 border-lime-400 transition"
      : "p-4 rounded-2xl border text-left font-bold bg-neutral-900 text-neutral-200 border-neutral-800 hover:border-neutral-700 transition";
    btn.innerHTML = `<div class="text-base">${mod.tytul}</div><div class="text-xs mt-1 opacity-75">${mod.podtytul}</div>`;
    btn.onclick = () => wybierzModul(id);
    nav.appendChild(btn);
  });
}

function wybierzModul(id) {
  StanAplikacji.aktywnyModulId = id;
  renderujKafelkiModulow();
  const mod = window.MajsterModuly[id];
  const kontener = document.getElementById("kontener-modulu");
  kontener.innerHTML = mod.renderujFormularz(StanAplikacji.zapisanyCennik);
  przeliczAktywnyModul();
}

function dodajWlasnaPozycje() {
  const nazwa = document.getElementById("wlasna-nazwa").value.trim();
  const ilosc = Number(document.getElementById("wlasna-ilosc").value) || 0;
  const jedn = document.getElementById("wlasna-jedn").value;
  const stawka = Number(document.getElementById("wlasna-stawka").value) || 0;
  if (!nazwa || ilosc <= 0) return;

  StanAplikacji.wlasnePozycje.push({
    id: Date.now(),
    nazwa,
    ilosc,
    jednostka: jedn,
    stawka,
    wartosc: Number((ilosc * stawka).toFixed(2)),
  });

  document.getElementById("wlasna-nazwa").value = "";
  document.getElementById("wlasna-stawka").value = "";
  renderujListeWlasnych();
  przeliczAktywnyModul();
}

function usunWlasnaPozycje(id) {
  StanAplikacji.wlasnePozycje = StanAplikacji.wlasnePozycje.filter((p) => p.id !== id);
  renderujListeWlasnych();
  przeliczAktywnyModul();
}

function renderujListeWlasnych() {
  const ul = document.getElementById("lista-wlasnych");
  ul.innerHTML = StanAplikacji.wlasnePozycje
    .map(
      (p) => `
    <li class="flex justify-between items-center bg-neutral-950 px-3 py-2 rounded-xl border border-neutral-800">
      <span>${p.nazwa} (${p.ilosc} ${p.jednostka} × ${p.stawka} zł)</span>
      <div class="flex items-center gap-3">
        <strong class="text-lime-400">${p.wartosc.toFixed(2)} zł</strong>
        <button onclick="usunWlasnaPozycje(${p.id})" class="text-red-400 font-bold">✕</button>
      </div>
    </li>`
    )
    .join("");
}

function zapiszCennikLokalnie() {
  const mod = window.MajsterModuly[StanAplikacji.aktywnyModulId];
  if (mod && mod.pobierzAktualnyCennik) {
    StanAplikacji.zapisanyCennik = {
      ...StanAplikacji.zapisanyCennik,
      ...mod.pobierzAktualnyCennik(),
    };
    localStorage.setItem("majsterlicz_cennik_v1", JSON.stringify(StanAplikacji.zapisanyCennik));
  }
  localStorage.setItem(
    "majsterlicz_firma_v1",
    JSON.stringify({
      nazwa: document.getElementById("firma-nazwa").value,
      tel: document.getElementById("firma-tel").value,
    })
  );
  alert("Twój cennik oraz dane firmy zostały zapisane na stałe!");
}

function przeliczAktywnyModul() {
  const mod = window.MajsterModuly[StanAplikacji.aktywnyModulId];
  if (!mod) return;

  const wynikModulu = mod.oblicz();
  const wszystkiePrace = [...wynikModulu.pozycjeRobocizny, ...StanAplikacji.wlasnePozycje];
  const sumaRobocizna = Number(
    wszystkiePrace.reduce((acc, item) => acc + item.wartosc, 0).toFixed(2)
  );
  const kwotaMat = StanAplikacji.trybZMaterialem
    ? Number(document.getElementById("kwota-materialu").value) || 0
    : 0;
  const sumaCalkowita = Number((sumaRobocizna + kwotaMat).toFixed(2));

  window.OstatniWynikDoPDF = {
    opisObiektu: wynikModulu.opisObiektu,
    pozycjeRobocizny: wszystkiePrace,
    sumaRobocizna,
    trybZMaterialem: StanAplikacji.trybZMaterialem,
    kwotaMaterialuHurtownia: kwotaMat,
    sumaCalkowita,
    materialy: wynikModulu.materialy,
  };

  const sekcja = document.getElementById("sekcja-wynikow");
  sekcja.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 class="font-bold text-base text-lime-400 mb-2">Wycena Twojej robocizny</h3>
        <ul class="text-xs space-y-1.5 text-neutral-300">
          ${wszystkiePrace
            .map(
              (p) => `
            <li class="flex justify-between border-b border-neutral-800 pb-1">
              <span>${p.nazwa} (${p.ilosc} ${p.jednostka})</span>
              <strong class="text-white">${p.wartosc.toFixed(2)} zł</strong>
            </li>`
            )
            .join("")}
        </ul>
        <div class="mt-3 p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1">
          <div class="flex justify-between text-sm">
            <span>Robocizna netto:</span>
            <strong class="text-lime-400 text-base">${sumaRobocizna.toFixed(2)} zł</strong>
          </div>
          ${
            StanAplikacji.trybZMaterialem
              ? `<div class="flex justify-between text-sm">
                  <span>Razem (robocizna + materiał):</span>
                  <strong class="text-white text-base">${sumaCalkowita.toFixed(2)} zł</strong>
                </div>`
              : ""
          }
        </div>
      </div>

      <div>
        <h3 class="font-bold text-base text-lime-400 mb-2">Lista materiałów do zamówienia (bez cen)</h3>
        <ul class="text-xs space-y-1.5 text-neutral-300">
          ${wynikModulu.materialy
            .map(
              (m) => `
            <li class="flex justify-between border-b border-neutral-800 pb-1">
              <span>${m.nazwa}</span>
              <strong class="text-lime-400">${m.ilosc} ${m.jednostka}</strong>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-neutral-800">
      <button onclick="wygenerujPdfZSaldem('KLIENT')" class="bg-lime-400 hover:bg-lime-300 text-neutral-950 font-extrabold py-3 rounded-xl transition">
        Pobierz Ofertę PDF dla Klienta (1 kredyt)
      </button>
      <button onclick="wygenerujPdfZSaldem('HURTOWNIA')" class="bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 rounded-xl border border-neutral-700 transition">
        Pobierz Listę Materiałów na Hurtownię PDF
      </button>
    </div>
  `;
}

function wygenerujPdfZSaldem(typ) {
  if (typ === "KLIENT") {
    if (StanAplikacji.kredyty <= 0) {
      alert("Brak kredytów! Doładuj konto BLIK-iem lub wpisz kod promocyjny.");
      return;
    }
    StanAplikacji.kredyty -= 1;
    localStorage.setItem("majsterlicz_kredyty_v1", StanAplikacji.kredyty);
    odswiezSaldoUI();
    window.MajsterPDF.generujOferteKlienta(window.OstatniWynikDoPDF);
  } else {
    window.MajsterPDF.generujListeHurtownia(window.OstatniWynikDoPDF);
  }
}

function otworzModalDoladowania() {
  const kod = prompt("Wpisz kod promocyjny / od znajomego (np. START14) lub wpisz BLIK (test +5 kredytów):");
  if (!kod) return;
  const czysty = kod.trim().toUpperCase();
  if (czysty === "START14" || czysty === "BLIK") {
    StanAplikacji.kredyty += 5;
    localStorage.setItem("majsterlicz_kredyty_v1", StanAplikacji.kredyty);
    odswiezSaldoUI();
    alert("Dodano +5 kredytów do Twojego konta!");
  } else {
    alert("Nieznany kod. Wpisz START14 aby przetestować.");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  inicjalizujStan();
  const pierwszyModul = Object.keys(window.MajsterModuly)[0];
  if (pierwszyModul) wybierzModul(pierwszyModul);
});
