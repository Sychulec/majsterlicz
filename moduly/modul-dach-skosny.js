window.MajsterModuly["dach-skosny"] = {
  tytul: "Dach Skośny",
  podtytul: "Więźba, membrana, łaty, blacha, rynny",

  renderujFormularz(zapisanyCennik) {
    const c = {
      wiezbaM2: zapisanyCennik.ds_wiezbaM2 ?? 55,
      membranaLacyM2: zapisanyCennik.ds_membranaLacyM2 ?? 22,
      krycieBlachaM2: zapisanyCennik.ds_krycieBlachaM2 ?? 45,
      obrobkiMb: zapisanyCennik.ds_obrobkiMb ?? 35,
      gasioryMb: zapisanyCennik.ds_gasioryMb ?? 30,
      rynnyMb: zapisanyCennik.ds_rynnyMb ?? 40,
      kominSzt: zapisanyCennik.ds_kominSzt ?? 450,
      oknoDachoweSzt: zapisanyCennik.ds_oknoDachoweSzt ?? 350,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-4">
          <h2 class="font-bold text-base text-lime-400 border-b border-neutral-800 pb-2">1. Wymiary dachu skośnego</h2>
          
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div>
              <label class="text-xs text-neutral-400">Powierzchnia w rzucie (m²)</label>
              <input id="ds-rzut-m2" type="number" step="0.1" value="230" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Typ konstrukcji dachu</label>
              <select id="ds-typ" onchange="zmienTypDachuSkosnego()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
                <option value="dwuspadowy">Dwuspadowy (prosty)</option>
                <option value="kopertowy" selected>Kopertowy / Wielopołaciowy</option>
              </select>
            </div>
            <div>
              <label class="text-xs text-neutral-400">Okapy łączna dł. (mb)</label>
              <input id="ds-okapy-mb" type="number" step="0.1" value="65" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Kalenice + naroża (mb)</label>
              <input id="ds-kalenice-mb" type="number" step="0.1" value="48" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Kosze dachowe (mb)</label>
              <input id="ds-kosze-mb" type="number" step="0.1" value="13" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Wiatrownice / Szczyty (mb)</label>
              <input id="ds-szczyty-mb" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Kominy (szt.)</label>
              <input id="ds-kominy" type="number" value="2" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
            <div>
              <label class="text-xs text-neutral-400">Okna dachowe (szt.)</label>
              <input id="ds-okna" type="number" value="2" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1">
            </div>
          </div>

          <div class="space-y-3 pt-2 border-t border-neutral-800">
            <div>
              <div class="flex justify-between text-xs"><span class="text-neutral-400">Kąt nachylenia połaci:</span><strong id="ds-kat-txt" class="text-lime-400">25°</strong></div>
              <input id="ds-kat" type="range" min="15" max="50" value="25" oninput="document.getElementById('ds-kat-txt').textContent=this.value+'°'; przeliczAktywnyModul()" class="w-full accent-lime-400">
            </div>
            <div>
              <div class="flex justify-between text-xs"><span class="text-neutral-400">Odpad blachodachówki (docinki):</span><strong id="ds-odpad-txt" class="text-lime-400">18%</strong></div>
              <input id="ds-odpad" type="range" min="8" max="28" value="18" oninput="document.getElementById('ds-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()" class="w-full accent-lime-400">
            </div>
          </div>

          <div class="space-y-2 pt-2 border-t border-neutral-800 text-sm">
            <label class="flex items-center gap-2"><input id="ds-rob-wiezba" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Montaż więźby dachowej</label>
            <label class="flex items-center gap-2"><input id="ds-rob-membrana" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Membrana dachowa + kontrłaty + łacenie</label>
            <label class="flex items-center gap-2"><input id="ds-rob-blacha" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Krycie blachodachówką + gąsiory + obróbki</label>
            <label class="flex items-center gap-2"><input id="ds-rob-rynny" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Montaż orynnowania (rynny + rury spustowe)</label>
          </div>
        </section>

        <section class="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-2.5 text-sm">
          <h2 class="font-bold text-base text-lime-400 border-b border-neutral-800 pb-2">2. Twój cennik robocizny (zł)</h2>
          <div class="flex justify-between items-center"><span>Montaż więźby (zł/m² połaci)</span><input id="c-ds-wiezba" type="number" value="${c.wiezbaM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Membrana + łaty + kontrłaty (zł/m²)</span><input id="c-ds-membrana" type="number" value="${c.membranaLacyM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Krycie blachodachówką (zł/m²)</span><input id="c-ds-blacha" type="number" value="${c.krycieBlachaM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Obróbki blacharskie i kosze (zł/mb)</span><input id="c-ds-obrobki" type="number" value="${c.obrobkiMb}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Montaż gąsiorów + taśma (zł/mb)</span><input id="c-ds-gasiory" type="number" value="${c.gasioryMb}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Montaż rynien (zł/mb)</span><input id="c-ds-rynny" type="number" value="${c.rynnyMb}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Obróbka komina (zł/szt.)</span><input id="c-ds-komin" type="number" value="${c.kominSzt}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Montaż okna dachowego (zł/szt.)</span><input id="c-ds-okno" type="number" value="${c.oknoDachoweSzt}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
        </section>
      </div>
    `;
  },

  pobierzAktualnyCennik() {
    return {
      ds_wiezbaM2: Number(document.getElementById("c-ds-wiezba").value),
      ds_membranaLacyM2: Number(document.getElementById("c-ds-membrana").value),
      ds_krycieBlachaM2: Number(document.getElementById("c-ds-blacha").value),
      ds_obrobkiMb: Number(document.getElementById("c-ds-obrobki").value),
      ds_gasioryMb: Number(document.getElementById("c-ds-gasiory").value),
      ds_rynnyMb: Number(document.getElementById("c-ds-rynny").value),
      ds_kominSzt: Number(document.getElementById("c-ds-komin").value),
      ds_oknoDachoweSzt: Number(document.getElementById("c-ds-okno").value),
    };
  },
  oblicz() {
    const rzutM2 = Number(document.getElementById("ds-rzut-m2").value) || 0;
    const kat = Number(document.getElementById("ds-kat").value) || 25;
    const odpadPct = Number(document.getElementById("ds-odpad").value) || 18;
    const okapyMb = Number(document.getElementById("ds-okapy-mb").value) || 0;
    const kaleniceMb = Number(document.getElementById("ds-kalenice-mb").value) || 0;
    const koszeMb = Number(document.getElementById("ds-kosze-mb").value) || 0;
    const szczytyMb = Number(document.getElementById("ds-szczyty-mb").value) || 0;
    const kominy = Number(document.getElementById("ds-kominy").value) || 0;
    const okna = Number(document.getElementById("ds-okna").value) || 0;

    const robWiezba = document.getElementById("ds-rob-wiezba").checked;
    const robMembrana = document.getElementById("ds-rob-membrana").checked;
    const robBlacha = document.getElementById("ds-rob-blacha").checked;
    const robRynny = document.getElementById("ds-rob-rynny").checked;

    const radiany = (kat * Math.PI) / 180;
    const powPolaci = Number((rzutM2 / Math.cos(radiany)).toFixed(2));
    const obrobkiRazemMb = Number((okapyMb + koszeMb + szczytyMb).toFixed(2));

    const c = this.pobierzAktualnyCennik();
    const pozycjeRobocizny = [];

    if (robWiezba) {
      pozycjeRobocizny.push({ nazwa: "Montaz wiezby dachowej", ilosc: powPolaci, jednostka: "m²", stawka: c.ds_wiezbaM2, wartosc: Number((powPolaci * c.ds_wiezbaM2).toFixed(2)) });
    }
    if (robMembrana) {
      pozycjeRobocizny.push({ nazwa: "Membrana dachowa + kontrlaty + lacenie", ilosc: powPolaci, jednostka: "m²", stawka: c.ds_membranaLacyM2, wartosc: Number((powPolaci * c.ds_membranaLacyM2).toFixed(2)) });
    }
    if (robBlacha) {
      pozycjeRobocizny.push({ nazwa: "Krycie blachodachowka", ilosc: powPolaci, jednostka: "m²", stawka: c.ds_krycieBlachaM2, wartosc: Number((powPolaci * c.ds_krycieBlachaM2).toFixed(2)) });
      if (obrobkiRazemMb > 0) {
        pozycjeRobocizny.push({ nazwa: "Obrobki blacharskie (okapy, kosze, wiatrownice)", ilosc: obrobkiRazemMb, jednostka: "mb", stawka: c.ds_obrobkiMb, wartosc: Number((obrobkiRazemMb * c.ds_obrobkiMb).toFixed(2)) });
      }
      if (kaleniceMb > 0) {
        pozycjeRobocizny.push({ nazwa: "Montaz gasiorow i tasmy kalenicowej", ilosc: kaleniceMb, jednostka: "mb", stawka: c.ds_gasioryMb, wartosc: Number((kaleniceMb * c.ds_gasioryMb).toFixed(2)) });
      }
    }
    if (robRynny && okapyMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz orynnowania (rynny + rury)", ilosc: okapyMb, jednostka: "mb", stawka: c.ds_rynnyMb, wartosc: Number((okapyMb * c.ds_rynnyMb).toFixed(2)) });
    }
    if (kominy > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka dekarska kominow", ilosc: kominy, jednostka: "szt.", stawka: c.ds_kominSzt, wartosc: Number((kominy * c.ds_kominSzt).toFixed(2)) });
    }
    if (okna > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz okien dachowych z kolnierzem", ilosc: okna, jednostka: "szt.", stawka: c.ds_oknoDachoweSzt, wartosc: Number((okna * c.ds_oknoDachoweSzt).toFixed(2)) });
    }

    const materialy = [];
    if (robWiezba) {
      materialy.push({ nazwa: "Tarcica na wiezbe dachowa (szacunek +5% zapasu)", ilosc: Number((powPolaci * 0.048).toFixed(2)), jednostka: "m³" });
      materialy.push({ nazwa: "Gwozdzie ciesielskie + laczniki i szpilki (kpl.)", ilosc: Math.ceil(powPolaci / 25), jednostka: "op." });
    }
    if (robMembrana) {
      materialy.push({ nazwa: "Membrana dachowa wysokoparoprzepuszczalna (rolka 75 m²)", ilosc: Math.ceil((powPolaci * 1.15) / 75), jednostka: "rolka" });
      materialy.push({ nazwa: "Kontrlaty (ok. 1,15 mb/m² + 10% zapasu)", ilosc: Math.ceil(powPolaci * 1.15 * 1.1), jednostka: "mb" });
      materialy.push({ nazwa: "Laty dachowe 4x5 cm (co 35 cm + 10% zapasu)", ilosc: Math.ceil((powPolaci / 0.35) * 1.1), jednostka: "mb" });
      materialy.push({ nazwa: "Gwozdzie pierscieniowe do lat i kontrlat", ilosc: Math.ceil(powPolaci * 0.045), jednostka: "kg" });
    }
    if (robBlacha) {
      const blachaZOdpadami = Number((powPolaci * (1 + odpadPct / 100)).toFixed(2));
      materialy.push({ nazwa: "Blachodachowka (z odpadem " + odpadPct + "%)", ilosc: blachaZOdpadami, jednostka: "m²" });
      if (kaleniceMb > 0) {
        materialy.push({ nazwa: "Gasiory dachowe (realne krycie 1,85 mb)", ilosc: Math.ceil(kaleniceMb / 1.85), jednostka: "szt." });
        materialy.push({ nazwa: "Tasma kalenicowa wentylacyjna (rolka 5 mb)", ilosc: Math.ceil(kaleniceMb / 5), jednostka: "rolka" });
      }
      if (obrobkiRazemMb > 0) {
        materialy.push({ nazwa: "Obrobki blacharskie (pasy 2 mb + 10% na zaklady)", ilosc: Math.ceil((obrobkiRazemMb * 1.1) / 2), jednostka: "szt." });
      }
      materialy.push({ nazwa: "Wkrety farmerskie (paczka 250 szt. - 9 szt./m²)", ilosc: Math.ceil((blachaZOdpadami * 9) / 250), jednostka: "op." });
    }
    if (robRynny && okapyMb > 0) {
      materialy.push({ nazwa: "Rynny dachowe + rury spustowe (kpl.)", ilosc: okapyMb, jednostka: "mb" });
      materialy.push({ nazwa: "Haki rynnowe (co 60 cm)", ilosc: Math.ceil(okapyMb / 0.6), jednostka: "szt." });
    }

    return {
      opisObiektu: "Dach skosny kat " + kat + " st. (rzut " + rzutM2 + " m² -> polac " + powPolaci + " m²)",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};

function zmienTypDachuSkosnego() {
  const typ = document.getElementById("ds-typ").value;
  const suwak = document.getElementById("ds-odpad");
  const txt = document.getElementById("ds-odpad-txt");
  if (typ === "dwuspadowy") {
    suwak.value = 10;
    txt.textContent = "10%";
  } else {
    suwak.value = 18;
    txt.textContent = "18%";
  }
  przeliczAktywnyModul();
}
