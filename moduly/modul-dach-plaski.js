window.MajsterModuly["dach-plaski"] = {
  tytul: "Dach Płaski / Taras",
  podtytul: "Papy, styropian, spadki, attyki",

  renderujFormularz(zapisanyCennik) {
    const c = {
      gruntM2: zapisanyCennik.dp_gruntM2 ?? 9,
      paroizolacjaM2: zapisanyCennik.dp_paroizolacjaM2 ?? 18,
      styropianM2: zapisanyCennik.dp_styropianM2 ?? 20,
      papaSamoprzylepnaM2: zapisanyCennik.dp_papaSamoprzylepnaM2 ?? 20,
      papaNawierzchniowaM2: zapisanyCennik.dp_papaNawierzchniowaM2 ?? 35,
      attykaMb: zapisanyCennik.dp_attykaMb ?? 45,
      scianaMb: zapisanyCennik.dp_scianaMb ?? 30,
      kominSzt: zapisanyCennik.dp_kominSzt ?? 350,
      lejSzt: zapisanyCennik.dp_lejSzt ?? 150,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-4">
          <h2 class="font-bold text-base text-lime-400 border-b border-neutral-800 pb-2">1. Wymiary i zakres prac</h2>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div><label class="text-xs text-neutral-400">Długość (m)</label><input id="dp-dl" type="number" step="0.01" value="8.04" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Szerokość (m)</label><input id="dp-sz" type="number" step="0.01" value="1.70" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Attyki (mb)</label><input id="dp-attyka-mb" type="number" step="0.01" value="11.44" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Ściana budynku (mb)</label><input id="dp-sciana-mb" type="number" step="0.01" value="8.04" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Kominy pow. (m²)</label><input id="dp-komin-m2" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Kominy (szt.)</label><input id="dp-komin-szt" type="number" value="0" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Wpusty / Leje (szt.)</label><input id="dp-leje" type="number" value="1" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
            <div><label class="text-xs text-neutral-400">Wys. wywinięcia (m)</label><input id="dp-wys-attyka" type="number" step="0.1" value="0.5" oninput="przeliczAktywnyModul()" class="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2 mt-1"></div>
          </div>

          <div class="space-y-3 pt-2 border-t border-neutral-800">
            <div>
              <div class="flex justify-between text-xs"><span class="text-neutral-400">Odpad + zakłady papy:</span><strong id="dp-odpad-txt" class="text-lime-400">20%</strong></div>
              <input id="dp-odpad" type="range" min="10" max="30" value="20" oninput="document.getElementById('dp-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()" class="w-full accent-lime-400">
            </div>
            <div>
              <div class="flex justify-between text-xs"><span class="text-neutral-400">Grubość styropianu bazy:</span><strong id="dp-styro-txt" class="text-lime-400">10 cm</strong></div>
              <input id="dp-styro-cm" type="range" min="5" max="30" step="5" value="10" oninput="document.getElementById('dp-styro-txt').textContent=this.value+' cm'; przeliczAktywnyModul()" class="w-full accent-lime-400">
            </div>
          </div>

          <div class="space-y-2 pt-2 border-t border-neutral-800 text-sm">
            <label class="flex items-center gap-2"><input id="dp-rob-grunt" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Gruntowanie podłoża</label>
            <label class="flex items-center gap-2"><input id="dp-rob-paro" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> 1. Papa podkładowa zgrzewalna (paroizolacja)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-styro" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> 2. Styropian baza + spadki 3% (płyty 1x1m)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-samo" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> 3. Papa podkładowa samoprzylepna (10 m²)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-naw" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> 4. Papa nawierzchniowa 5,2 mm (rolka 5 m²)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-attyka" type="checkbox" checked onchange="przeliczAktywnyModul()" class="accent-lime-400"> Ocieplenie i obróbka attyk</label>
            <label class="flex items-center gap-2"><input id="dp-dwustronny" type="checkbox" onchange="przeliczAktywnyModul()" class="accent-lime-400"> Spadek w 2 strony (kalenica pośrodku)</label>
          </div>
        </section>

        <section class="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-2.5 text-sm">
          <h2 class="font-bold text-base text-lime-400 border-b border-neutral-800 pb-2">2. Twój cennik robocizny (zł)</h2>
          <div class="flex justify-between items-center"><span>Gruntowanie (zł/m²)</span><input id="c-dp-grunt" type="number" value="${c.gruntM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Papa paroizolacja (zł/m²)</span><input id="c-dp-paro" type="number" value="${c.paroizolacjaM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Styropian baza + spadki (zł/m²)</span><input id="c-dp-styro" type="number" value="${c.styropianM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Papa samoprzylepna (zł/m²)</span><input id="c-dp-samo" type="number" value="${c.papaSamoprzylepnaM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Papa nawierzchniowa 5,2 (zł/m²)</span><input id="c-dp-naw" type="number" value="${c.papaNawierzchniowaM2}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Attyka komplet obróbka (zł/mb)</span><input id="c-dp-attyka" type="number" value="${c.attykaMb}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Wywinięcie na ścianę (zł/mb)</span><input id="c-dp-sciana" type="number" value="${c.scianaMb}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Obróbka komina (zł/szt.)</span><input id="c-dp-komin" type="number" value="${c.kominSzt}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
          <div class="flex justify-between items-center"><span>Montaż wpustu / leja (zł/szt.)</span><input id="c-dp-lej" type="number" value="${c.lejSzt}" oninput="przeliczAktywnyModul()" class="w-24 bg-neutral-950 border border-neutral-800 rounded-lg p-1.5 text-right font-bold"></div>
        </section>
      </div>
    `;
  },

  pobierzAktualnyCennik() {
    return {
      dp_gruntM2: Number(document.getElementById("c-dp-grunt").value),
      dp_paroizolacjaM2: Number(document.getElementById("c-dp-paro").value),
      dp_styropianM2: Number(document.getElementById("c-dp-styro").value),
      dp_papaSamoprzylepnaM2: Number(document.getElementById("c-dp-samo").value),
      dp_papaNawierzchniowaM2: Number(document.getElementById("c-dp-naw").value),
      dp_attykaMb: Number(document.getElementById("c-dp-attyka").value),
      dp_scianaMb: Number(document.getElementById("c-dp-sciana").value),
      dp_kominSzt: Number(document.getElementById("c-dp-komin").value),
      dp_lejSzt: Number(document.getElementById("c-dp-lej").value),
    };
  },

  oblicz() {
    const dl = Number(document.getElementById("dp-dl").value) || 0;
    const sz = Number(document.getElementById("dp-sz").value) || 0;
    const attykaMb = Number(document.getElementById("dp-attyka-mb").value) || 0;
    const scianaMb = Number(document.getElementById("dp-sciana-mb").value) || 0;
    const kominM2 = Number(document.getElementById("dp-komin-m2").value) || 0;
    const kominSzt = Number(document.getElementById("dp-komin-szt").value) || 0;
    const leje = Number(document.getElementById("dp-leje").value) || 0;
    const wysAttyka = Number(document.getElementById("dp-wys-attyka").value) || 0.5;
    const odpadPct = Number(document.getElementById("dp-odpad").value) || 20;
    const styroCm = Number(document.getElementById("dp-styro-cm").value) || 10;
    const robGrunt = document.getElementById("dp-rob-grunt").checked;
    const robParo = document.getElementById("dp-rob-paro").checked;
    const robStyro = document.getElementById("dp-rob-styro").checked;
    const robSamo = document.getElementById("dp-rob-samo").checked;
    const robNaw = document.getElementById("dp-rob-naw").checked;
    const robAttyka = document.getElementById("dp-rob-attyka").checked;
    const dwustronny = document.getElementById("dp-dwustronny").checked;

    const c = this.pobierzAktualnyCennik();
    const powNetto = Math.max(0, Number((dl * sz - kominM2).toFixed(2)));
    const powWywiniec = (attykaMb + scianaMb) * wysAttyka;
    const mnoznikOdpad = 1 + odpadPct / 100;

    const pozycjeRobocizny = [];
    if (robGrunt) {
      pozycjeRobocizny.push({ nazwa: "Gruntowanie podloza", ilosc: powNetto, jednostka: "m²", stawka: c.dp_gruntM2, wartosc: Number((powNetto * c.dp_gruntM2).toFixed(2)) });
    }
    if (robParo) {
      pozycjeRobocizny.push({ nazwa: "Papa podkladowa zgrzewalna (paroizolacja)", ilosc: powNetto, jednostka: "m²", stawka: c.dp_paroizolacjaM2, wartosc: Number((powNetto * c.dp_paroizolacjaM2).toFixed(2)) });
    }
    if (robStyro) {
      pozycjeRobocizny.push({ nazwa: "Styropian baza " + styroCm + " cm + spadki 3%", ilosc: powNetto, jednostka: "m²", stawka: c.dp_styropianM2, wartosc: Number((powNetto * c.dp_styropianM2).toFixed(2)) });
    }
    if (robSamo) {
      pozycjeRobocizny.push({ nazwa: "Papa podkladowa samoprzylepna", ilosc: powNetto, jednostka: "m²", stawka: c.dp_papaSamoprzylepnaM2, wartosc: Number((powNetto * c.dp_papaSamoprzylepnaM2).toFixed(2)) });
    }
    if (robNaw) {
      pozycjeRobocizny.push({ nazwa: "Papa nawierzchniowa 5,2 mm", ilosc: powNetto, jednostka: "m²", stawka: c.dp_papaNawierzchniowaM2, wartosc: Number((powNetto * c.dp_papaNawierzchniowaM2).toFixed(2)) });
    }
    if (robAttyka && attykaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka attyk (styropian + papy)", ilosc: attykaMb, jednostka: "mb", stawka: c.dp_attykaMb, wartosc: Number((attykaMb * c.dp_attykaMb).toFixed(2)) });
    }
    if (scianaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Wywinięcie papy na sciane budynku", ilosc: scianaMb, jednostka: "mb", stawka: c.dp_scianaMb, wartosc: Number((scianaMb * c.dp_scianaMb).toFixed(2)) });
    }
    if (kominSzt > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka dekarska kominow", ilosc: kominSzt, jednostka: "szt.", stawka: c.dp_kominSzt, wartosc: Number((kominSzt * c.dp_kominSzt).toFixed(2)) });
    }
    if (leje > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz wpustu / leja dachowego", ilosc: leje, jednostka: "szt.", stawka: c.dp_lejSzt, wartosc: Number((leje * c.dp_lejSzt).toFixed(2)) });
    }

    const powPapy = (powNetto + powWywiniec) * mnoznikOdpad;
    const krotszyBok = Math.min(dl, sz);
    const dlSpadku = dwustronny ? krotszyBok / 2 : krotszyBok;
    const srGruboscKlinaM = (2 + (2 + dlSpadku * 100 * 0.03)) / 2 / 100;
    const powKlejenia = powNetto * 2 + (robAttyka ? attykaMb * wysAttyka : 0);

    const materialy = [];
    materialy.push({
      nazwa: "Grunt bitumiczny (wiadro 10 kg)",
      ilosc: Math.max(1, Math.ceil(((powNetto + powWywiniec) * 0.25) / 10)),
      jednostka: "wiadro",
    });

    if (robParo) {
      materialy.push({
        nazwa: "Papa podkladowa zgrzewalna (rolka 10 m²)",
        ilosc: Math.ceil(powPapy / 10),
        jednostka: "rolka",
      });
    }
    if (robStyro) {
      materialy.push({
        nazwa: "Styropian EPS 100 baza " + styroCm + " cm (paczka 0,3 m³)",
        ilosc: Math.ceil((powNetto * (styroCm / 100) * 1.08) / 0.3),
        jednostka: "paczka",
      });
      materialy.push({
        nazwa: "Styropian spadkowy 3% (start 2 cm, plyty 1x1 m)",
        ilosc: Number((powNetto * srGruboscKlinaM * 1.1).toFixed(2)),
        jednostka: "m³",
      });
      if (robAttyka && attykaMb > 0) {
        materialy.push({
          nazwa: "Styropian na attyke 10 cm (paczka 0,3 m³)",
          ilosc: Math.ceil((attykaMb * wysAttyka * 0.1 * 1.08) / 0.3),
          jednostka: "paczka",
        });
      }
      materialy.push({
        nazwa: "Klej poliuretanowy PU do styropianu (750 ml)",
        ilosc: Math.ceil((powKlejenia / 5.5) * 1.15),
        jednostka: "puszka",
      });
    }
    if (robSamo) {
      materialy.push({
        nazwa: "Papa podkladowa samoprzylepna (rolka 10 m²)",
        ilosc: Math.ceil(powPapy / 10),
        jednostka: "rolka",
      });
    }
    if (robNaw) {
      materialy.push({
        nazwa: "Papa nawierzchniowa 5,2 mm (rolka 5 m²)",
        ilosc: Math.ceil(powPapy / 5),
        jednostka: "rolka",
      });
    }
    if (leje > 0) {
      materialy.push({
        nazwa: "Wpust dachowy / attykowy z kolnierzem",
        ilosc: leje,
        jednostka: "szt.",
      });
    }

    return {
      opisObiektu: "Dach plaski / Taras " + dl + "m x " + sz + "m (" + powNetto + " m² netto)",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};

