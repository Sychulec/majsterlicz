window.MajsterModuly["wykonczenia"] = {
  tytul: "Wykończenia",
  podtytul: "G-K, gładzie, malowanie, płytki, podłogi",

  renderujFormularz(zapisanyCennik) {
    const c = {
      gkSufitM2: zapisanyCennik.wyk_gkSufitM2 ?? 95,
      gkScianaM2: zapisanyCennik.wyk_gkScianaM2 ?? 110,
      gladzieM2: zapisanyCennik.wyk_gladzieM2 ?? 35,
      malowanieM2: zapisanyCennik.wyk_malowanieM2 ?? 18,
      plytkiM2: zapisanyCennik.wyk_plytkiM2 ?? 130,
      paneleM2: zapisanyCennik.wyk_paneleM2 ?? 35,
      listwyMb: zapisanyCennik.wyk_listwyMb ?? 15,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="space-y-4">
          <h2>1. Metraże prac wykończeniowych</h2>
          <div class="grid grid-cols-2 text-sm">
            <div><label>Sufity podwieszane G-K (m²)</label><input id="wyk-gk-sufit" type="number" step="0.1" value="45" oninput="przeliczAktywnyModul()"></div>
            <div><label>Ścianki działowe G-K (m²)</label><input id="wyk-gk-sciana" type="number" step="0.1" value="20" oninput="przeliczAktywnyModul()"></div>
            <div><label>Gładzie szpachlowe 2x (m²)</label><input id="wyk-gladzie" type="number" step="0.1" value="160" oninput="przeliczAktywnyModul()"></div>
            <div><label>Malowanie z gruntem (m²)</label><input id="wyk-malowanie" type="number" step="0.1" value="205" oninput="przeliczAktywnyModul()"></div>
            <div><label>Układanie płytek (m²)</label><input id="wyk-plytki" type="number" step="0.1" value="35" oninput="przeliczAktywnyModul()"></div>
            <div><label>Panele podłogowe (m²)</label><input id="wyk-panele" type="number" step="0.1" value="65" oninput="przeliczAktywnyModul()"></div>
            <div><label>Listwy przypodłogowe (mb)</label><input id="wyk-listwy" type="number" step="0.1" value="58" oninput="przeliczAktywnyModul()"></div>
            <div><label>Narożniki aluminiowe (mb)</label><input id="wyk-narozniki" type="number" step="0.1" value="24" oninput="przeliczAktywnyModul()"></div>
          </div>

          <div class="space-y-3" style="border-top:1px solid #22262c; padding-top:12px;">
            <div>
              <div class="flex justify-between"><span>Odpad na płytki i panele:</span><strong id="wyk-odpad-txt" style="color:#b4f02e;">12%</strong></div>
              <input id="wyk-odpad" type="range" min="8" max="25" step="1" value="12" oninput="document.getElementById('wyk-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()">
            </div>
          </div>

          <div class="space-y-2 text-sm" style="border-top:1px solid #22262c; padding-top:12px;">
            <label class="flex items-center gap-2"><input id="wyk-rob-gk" type="checkbox" checked onchange="przeliczAktywnyModul()"> Zabudowy G-K (stelaż + płyty + szpachlowanie łączeń)</label>
            <label class="flex items-center gap-2"><input id="wyk-rob-gladzie" type="checkbox" checked onchange="przeliczAktywnyModul()"> Gładzie szpachlowe (2 warstwy + szlifowanie)</label>
            <label class="flex items-center gap-2"><input id="wyk-rob-mal" type="checkbox" checked onchange="przeliczAktywnyModul()"> Gruntowanie + 2x malowanie</label>
            <label class="flex items-center gap-2"><input id="wyk-rob-plytki" type="checkbox" checked onchange="przeliczAktywnyModul()"> Układanie płytek + fugowanie</label>
            <label class="flex items-center gap-2"><input id="wyk-rob-panele" type="checkbox" checked onchange="przeliczAktywnyModul()"> Układanie paneli + podkład + listwy</label>
          </div>
        </section>

        <section class="space-y-2 text-sm">
          <h2>2. Twój cennik robocizny (zł)</h2>
          <div class="pole-wiersz"><span>Sufit podwieszany G-K (zł/m²)</span><input id="c-wyk-gksufit" type="number" value="${c.gkSufitM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Ścianka działowa G-K (zł/m²)</span><input id="c-wyk-gksciana" type="number" value="${c.gkScianaM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Gładzie 2x + szlifowanie (zł/m²)</span><input id="c-wyk-gladzie" type="number" value="${c.gladzieM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Malowanie 2x + grunt (zł/m²)</span><input id="c-wyk-mal" type="number" value="${c.malowanieM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Układanie płytek (zł/m²)</span><input id="c-wyk-plytki" type="number" value="${c.plytkiM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Układanie paneli (zł/m²)</span><input id="c-wyk-panele" type="number" value="${c.paneleM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Montaż listew (zł/mb)</span><input id="c-wyk-listwy" type="number" value="${c.listwyMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
        </section>
      </div>
    `;
  },
  pobierzAktualnyCennik() {
    return {
      wyk_gkSufitM2: Number(document.getElementById("c-wyk-gksufit").value),
      wyk_gkScianaM2: Number(document.getElementById("c-wyk-gksciana").value),
      wyk_gladzieM2: Number(document.getElementById("c-wyk-gladzie").value),
      wyk_malowanieM2: Number(document.getElementById("c-wyk-mal").value),
      wyk_plytkiM2: Number(document.getElementById("c-wyk-plytki").value),
      wyk_paneleM2: Number(document.getElementById("c-wyk-panele").value),
      wyk_listwyMb: Number(document.getElementById("c-wyk-listwy").value),
    };
  },

  oblicz() {
    const gkSufit = Number(document.getElementById("wyk-gk-sufit").value) || 0;
    const gkSciana = Number(document.getElementById("wyk-gk-sciana").value) || 0;
    const gladzie = Number(document.getElementById("wyk-gladzie").value) || 0;
    const malowanie = Number(document.getElementById("wyk-malowanie").value) || 0;
    const plytki = Number(document.getElementById("wyk-plytki").value) || 0;
    const panele = Number(document.getElementById("wyk-panele").value) || 0;
    const listwy = Number(document.getElementById("wyk-listwy").value) || 0;
    const narozniki = Number(document.getElementById("wyk-narozniki").value) || 0;
    const odpadPct = Number(document.getElementById("wyk-odpad").value) || 12;

    const robGk = document.getElementById("wyk-rob-gk").checked;
    const robGladzie = document.getElementById("wyk-rob-gladzie").checked;
    const robMal = document.getElementById("wyk-rob-mal").checked;
    const robPlytki = document.getElementById("wyk-rob-plytki").checked;
    const robPanele = document.getElementById("wyk-rob-panele").checked;

    const c = this.pobierzAktualnyCennik();
    const mnoznikOdpad = 1 + odpadPct / 100;
    const pozycjeRobocizny = [];
    const materialy = [];

    if (robGk && (gkSufit > 0 || gkSciana > 0)) {
      if (gkSufit > 0) pozycjeRobocizny.push({ nazwa: "Sufity podwieszane G-K na stelazu", ilosc: gkSufit, jednostka: "m²", stawka: c.wyk_gkSufitM2, wartosc: Number((gkSufit * c.wyk_gkSufitM2).toFixed(2)) });
      if (gkSciana > 0) pozycjeRobocizny.push({ nazwa: "Scianki dzialowe G-K (obustronne)", ilosc: gkSciana, jednostka: "m²", stawka: c.wyk_gkScianaM2, wartosc: Number((gkSciana * c.wyk_gkScianaM2).toFixed(2)) });

      // Płyta G-K 1,2x2,6 m = 3,12 m2 (ścianka liczona x2 strony)
      const powPlyt = (gkSufit + gkSciana * 2) * 1.1;
      materialy.push({ nazwa: "Plyta karton-gips 12,5 mm (1,2x2,6 m = 3,12 m²)", ilosc: Math.ceil(powPlyt / 3.12), jednostka: "szt." });
      materialy.push({ nazwa: "Profile stalowe CD/UD lub CW/UW (odcinki 3 mb)", ilosc: Math.ceil(((gkSufit * 2.8 + gkSciana * 3.2) * 1.1) / 3), jednostka: "szt." });
      materialy.push({ nazwa: "Wieszaki ES / grzybki + laczniki krzyzowe", ilosc: Math.ceil(gkSufit * 2.5), jednostka: "szt." });
      materialy.push({ nazwa: "Wkrety do G-K 3,5x25 / 3,5x35 (op. 1000 szt.)", ilosc: Math.max(1, Math.ceil(((gkSufit + gkSciana * 2) * 20) / 1000)), jednostka: "op." });
      materialy.push({ nazwa: "Tasma zbrojaca flizelina/papier (rolka 25 mb)", ilosc: Math.max(1, Math.ceil(((gkSufit + gkSciana * 2) * 1.3) / 25)), jednostka: "rolka" });
      materialy.push({ nazwa: "Masa szpachlowa konstrukcyjna na laczenia (worek 20 kg)", ilosc: Math.max(1, Math.ceil(((gkSufit + gkSciana * 2) * 0.45) / 20)), jednostka: "worek" });
    }

    if (robGladzie && gladzie > 0) {
      pozycjeRobocizny.push({ nazwa: "Gladzie szpachlowe 2x + szlifowanie", ilosc: gladzie, jednostka: "m²", stawka: c.wyk_gladzieM2, wartosc: Number((gladzie * c.wyk_gladzieM2).toFixed(2)) });
      materialy.push({ nazwa: "Gladź szpachlowa gotowa / sypka (wiadro/worek 20 kg - ~1,6 kg/m²)", ilosc: Math.ceil((gladzie * 1.6 * 1.05) / 20), jednostka: "op." });
      if (narozniki > 0) materialy.push({ nazwa: "Naroznik aluminiowy tynkarski (odcinki 2,5 mb)", ilosc: Math.ceil((narozniki * 1.08) / 2.5), jednostka: "szt." });
    }

    if (robMal && malowanie > 0) {
      pozycjeRobocizny.push({ nazwa: "Gruntowanie + malowanie 2 warstwy", ilosc: malowanie, jednostka: "m²", stawka: c.wyk_malowanieM2, wartosc: Number((malowanie * c.wyk_malowanieM2).toFixed(2)) });
      materialy.push({ nazwa: "Grunt gleboko penetrujacy (banka 10 l - ~0,15 l/m²)", ilosc: Math.max(1, Math.ceil((malowanie * 0.15) / 10)), jednostka: "banka" });
      materialy.push({ nazwa: "Farba scienna/sufitowa 2 warstwy (wiadro 10 l - krycie ~6 m²/l)", ilosc: Math.ceil((malowanie / 6) * 1.1 / 10), jednostka: "wiadro" });
    }

    if (robPlytki && plytki > 0) {
      pozycjeRobocizny.push({ nazwa: "Ukladanie plytek + fugowanie", ilosc: plytki, jednostka: "m²", stawka: c.wyk_plytkiM2, wartosc: Number((plytki * c.wyk_plytkiM2).toFixed(2)) });
      materialy.push({ nazwa: "Plytki ceramiczne / gres (z odpadem " + odpadPct + "%)", ilosc: Number((plytki * mnoznikOdpad).toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Klej elastyczny do plytek (worek 25 kg - ~5 kg/m²)", ilosc: Math.ceil((plytki * 5 * 1.05) / 25), jednostka: "worek" });
      materialy.push({ nazwa: "Fuga elastyczna (op. 5 kg) + silikony", ilosc: Math.max(1, Math.ceil((plytki * 0.4) / 5)), jednostka: "op." });
    }

    if (robPanele && panele > 0) {
      pozycjeRobocizny.push({ nazwa: "Ukladanie paneli podlogowych + podklad", ilosc: panele, jednostka: "m²", stawka: c.wyk_paneleM2, wartosc: Number((panele * c.wyk_paneleM2).toFixed(2)) });
      materialy.push({ nazwa: "Panele podlogowe (z odpadem " + odpadPct + "%)", ilosc: Number((panele * mnoznikOdpad).toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Podklad pod panele + folia paroizolacyjna (z zapasem 8%)", ilosc: Number((panele * 1.08).toFixed(2)), jednostka: "m²" });
      if (listwy > 0) {
        pozycjeRobocizny.push({ nazwa: "Montaz listew przypodlogowych", ilosc: listwy, jednostka: "mb", stawka: c.wyk_listwyMb, wartosc: Number((listwy * c.wyk_listwyMb).toFixed(2)) });
        materialy.push({ nazwa: "Listwy przypodlogowe (odcinki 2,5 mb + 10% zapasu)", ilosc: Math.ceil((listwy * 1.1) / 2.5), jednostka: "szt." });
      }
    }

    return {
      opisObiektu: "Wykonczenia: G-K " + (gkSufit + gkSciana) + " m², gladzie " + gladzie + " m², plytki " + plytki + " m², panele " + panele + " m²",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};
