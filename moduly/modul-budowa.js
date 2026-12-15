window.MajsterModuly["budowa"] = {
  tytul: "Budowa Domu",
  podtytul: "Fundamenty, ściany, nadproża, strop",

  renderujFormularz(zapisanyCennik) {
    const c = {
      lawyMb: zapisanyCennik.bud_lawyMb ?? 120,
      scianyFundM2: zapisanyCennik.bud_scianyFundM2 ?? 85,
      scianyNosneM2: zapisanyCennik.bud_scianyNosneM2 ?? 75,
      scianyDzialoweM2: zapisanyCennik.bud_scianyDzialoweM2 ?? 60,
      stropM2: zapisanyCennik.bud_stropM2 ?? 135,
      kominyMb: zapisanyCennik.bud_kominyMb ?? 180,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="space-y-4">
          <h2>1. Wymiary stanu surowego</h2>
          <div class="grid grid-cols-2 text-sm">
            <div><label>Długość ław fundamentowych (mb)</label><input id="bud-lawy-mb" type="number" step="0.1" value="58" oninput="przeliczAktywnyModul()"></div>
            <div><label>Ściany fundamentowe (m²)</label><input id="bud-fund-m2" type="number" step="0.1" value="64" oninput="przeliczAktywnyModul()"></div>
            <div><label>Ściany nośne brutto (m²)</label><input id="bud-nosne-m2" type="number" step="0.1" value="165" oninput="przeliczAktywnyModul()"></div>
            <div><label>Otwory okienne i drzwiowe (m²)</label><input id="bud-otwory-m2" type="number" step="0.1" value="28" oninput="przeliczAktywnyModul()"></div>
            <div><label>Liczba nadproży (szt. otworów)</label><input id="bud-nadproza" type="number" value="14" oninput="przeliczAktywnyModul()"></div>
            <div><label>Ściany działowe netto (m²)</label><input id="bud-dzialowe-m2" type="number" step="0.1" value="55" oninput="przeliczAktywnyModul()"></div>
            <div><label>Powierzchnia stropu (m²)</label><input id="bud-strop-m2" type="number" step="0.1" value="125" oninput="przeliczAktywnyModul()"></div>
            <div><label>Kominy systemowe (mb)</label><input id="bud-kominy-mb" type="number" step="0.1" value="16" oninput="przeliczAktywnyModul()"></div>
          </div>

          <div class="space-y-3" style="border-top:1px solid #22262c; padding-top:12px;">
            <div>
              <div class="flex justify-between"><span>Grubość płyty stropowej:</span><strong id="bud-strop-txt" style="color:#b4f02e;">16 cm</strong></div>
              <input id="bud-strop-cm" type="range" min="12" max="24" step="2" value="16" oninput="document.getElementById('bud-strop-txt').textContent=this.value+' cm'; przeliczAktywnyModul()">
            </div>
            <div>
              <div class="flex justify-between"><span>Zapas na docinki bloczków/pustaków:</span><strong id="bud-odpad-txt" style="color:#b4f02e;">6%</strong></div>
              <input id="bud-odpad" type="range" min="3" max="12" step="1" value="6" oninput="document.getElementById('bud-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()">
            </div>
          </div>

          <div class="space-y-2 text-sm" style="border-top:1px solid #22262c; padding-top:12px;">
            <label class="flex items-center gap-2"><input id="bud-rob-fund" type="checkbox" checked onchange="przeliczAktywnyModul()"> Ławy + ściany fundamentowe + izolacja</label>
            <label class="flex items-center gap-2"><input id="bud-rob-sciany" type="checkbox" checked onchange="przeliczAktywnyModul()"> Murowanie ścian nośnych, działowych i nadproży</label>
            <label class="flex items-center gap-2"><input id="bud-rob-strop" type="checkbox" checked onchange="przeliczAktywnyModul()"> Szalowanie, zbrojenie i betonowanie stropu z wieńcem</label>
          </div>
        </section>

        <section class="space-y-2 text-sm">
          <h2>2. Twój cennik robocizny (zł)</h2>
          <div class="pole-wiersz"><span>Ławy fundamentowe ze zbrojeniem (zł/mb)</span><input id="c-bud-lawy" type="number" value="${c.lawyMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Murowanie ścian fundamentowych (zł/m²)</span><input id="c-bud-fund" type="number" value="${c.scianyFundM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Murowanie ścian nośnych + nadproża (zł/m²)</span><input id="c-bud-nosne" type="number" value="${c.scianyNosneM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Murowanie ścian działowych (zł/m²)</span><input id="c-bud-dzialowe" type="number" value="${c.scianyDzialoweM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Strop żelbetowy / Teriva z wieńcem (zł/m²)</span><input id="c-bud-strop" type="number" value="${c.stropM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Montaż kominów systemowych (zł/mb)</span><input id="c-bud-kominy" type="number" value="${c.kominyMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
        </section>
      </div>
    `;
  },
  pobierzAktualnyCennik() {
    return {
      bud_lawyMb: Number(document.getElementById("c-bud-lawy").value),
      bud_scianyFundM2: Number(document.getElementById("c-bud-fund").value),
      bud_scianyNosneM2: Number(document.getElementById("c-bud-nosne").value),
      bud_scianyDzialoweM2: Number(document.getElementById("c-bud-dzialowe").value),
      bud_stropM2: Number(document.getElementById("c-bud-strop").value),
      bud_kominyMb: Number(document.getElementById("c-bud-kominy").value),
    };
  },

  oblicz() {
    const lawyMb = Number(document.getElementById("bud-lawy-mb").value) || 0;
    const fundM2 = Number(document.getElementById("bud-fund-m2").value) || 0;
    const nosneBrutto = Number(document.getElementById("bud-nosne-m2").value) || 0;
    const otworyM2 = Number(document.getElementById("bud-otwory-m2").value) || 0;
    const nadprozaSzt = Number(document.getElementById("bud-nadproza").value) || 0;
    const dzialoweM2 = Number(document.getElementById("bud-dzialowe-m2").value) || 0;
    const stropM2 = Number(document.getElementById("bud-strop-m2").value) || 0;
    const kominyMb = Number(document.getElementById("bud-kominy-mb").value) || 0;

    const stropCm = Number(document.getElementById("bud-strop-cm").value) || 16;
    const odpadPct = Number(document.getElementById("bud-odpad").value) || 6;

    const robFund = document.getElementById("bud-rob-fund").checked;
    const robSciany = document.getElementById("bud-rob-sciany").checked;
    const robStrop = document.getElementById("bud-rob-strop").checked;

    const c = this.pobierzAktualnyCennik();
    const nosneNetto = Math.max(0, Number((nosneBrutto - otworyM2).toFixed(2)));
    const mnoznikOdpad = 1 + odpadPct / 100;

    const pozycjeRobocizny = [];
    const materialy = [];

    if (robFund) {
      if (lawyMb > 0) {
        pozycjeRobocizny.push({ nazwa: "Wykonanie law fundamentowych ze zbrojeniem", ilosc: lawyMb, jednostka: "mb", stawka: c.bud_lawyMb, wartosc: Number((lawyMb * c.bud_lawyMb).toFixed(2)) });
        // Ława standard 0,6m x 0,4m = 0,24 m3/mb + 5% zapasu
        materialy.push({ nazwa: "Beton towarowy B20/B25 na lawy (+5% zapasu)", ilosc: Number((lawyMb * 0.24 * 1.05).toFixed(2)), jednostka: "m³" });
        materialy.push({ nazwa: "Stal zbrojeniowa fi 12 + strzemiona fi 6 na lawy", ilosc: Math.ceil(lawyMb * 8.5), jednostka: "kg" });
      }
      if (fundM2 > 0) {
        pozycjeRobocizny.push({ nazwa: "Murowanie scian fundamentowych + izolacja", ilosc: fundM2, jednostka: "m²", stawka: c.bud_scianyFundM2, wartosc: Number((fundM2 * c.bud_scianyFundM2).toFixed(2)) });
        materialy.push({ nazwa: "Bloczki betonowe fundamentowe M6 (13,5 szt./m² + odpad)", ilosc: Math.ceil(fundM2 * 13.5 * mnoznikOdpad), jednostka: "szt." });
        materialy.push({ nazwa: "Zaprawa murarska cementowa (worek 25 kg - ~25 kg/m²)", ilosc: Math.ceil((fundM2 * 25) / 25), jednostka: "worek" });
        materialy.push({ nazwa: "Papa izolacyjna pozioma fundamentowa (rolka 10 mb)", ilosc: Math.ceil((lawyMb * 1.15) / 10), jednostka: "rolka" });
        materialy.push({ nazwa: "Masa bitumiczna Dysperbit (wiadro 20 kg - 2 warstwy)", ilosc: Math.max(1, Math.ceil((fundM2 * 2 * 1.5) / 20)), jednostka: "wiadro" });
        materialy.push({ nazwa: "Styrodur XPS 10 cm na fundamenty (paczka 0,3 m³)", ilosc: Math.ceil((fundM2 * 0.1 * 1.08) / 0.3), jednostka: "paczka" });
      }
    }

    if (robSciany) {
      if (nosneNetto > 0) {
        pozycjeRobocizny.push({ nazwa: "Murowanie scian nosnych + montaz nadprozy", ilosc: nosneNetto, jednostka: "m²", stawka: c.bud_scianyNosneM2, wartosc: Number((nosneNetto * c.bud_scianyNosneM2).toFixed(2)) });
        materialy.push({ nazwa: "Pustak ceramiczny / beton komorkowy 24-25 cm (8,5 szt./m² + odpad)", ilosc: Math.ceil(nosneNetto * 8.5 * mnoznikOdpad), jednostka: "szt." });
      }
      if (dzialoweM2 > 0) {
        pozycjeRobocizny.push({ nazwa: "Murowanie scian dzialowych", ilosc: dzialoweM2, jednostka: "m²", stawka: c.bud_scianyDzialoweM2, wartosc: Number((dzialoweM2 * c.bud_scianyDzialoweM2).toFixed(2)) });
        materialy.push({ nazwa: "Bloczek / pustak dzialowy 11,5-12 cm (8,5 szt./m² + odpad)", ilosc: Math.ceil(dzialoweM2 * 8.5 * mnoznikOdpad), jednostka: "szt." });
      }
      if (nosneNetto + dzialoweM2 > 0) {
        materialy.push({ nazwa: "Zaprawa klejowa / cienkowarstwowa do murowania (worek 25 kg)", ilosc: Math.ceil(((nosneNetto + dzialoweM2) * 5.5) / 25), jednostka: "worek" });
      }
      if (nadprozaSzt > 0) {
        materialy.push({ nazwa: "Nadproza strunobetonowe / L19 (komplety na otwory)", ilosc: nadprozaSzt * 2, jednostka: "szt." });
      }
      if (kominyMb > 0) {
        pozycjeRobocizny.push({ nazwa: "Montaz kominow systemowych", ilosc: kominyMb, jednostka: "mb", stawka: c.bud_kominyMb, wartosc: Number((kominyMb * c.bud_kominyMb).toFixed(2)) });
        materialy.push({ nazwa: "Kominy systemowe ceramiczne komplet (pustaki + wklad + welna)", ilosc: kominyMb, jednostka: "mb" });
      }
    }

    if (robStrop && stropM2 > 0) {
      pozycjeRobocizny.push({ nazwa: "Wykonanie stropu zelbetowego z wiencem (" + stropCm + " cm)", ilosc: stropM2, jednostka: "m²", stawka: c.bud_stropM2, wartosc: Number((stropM2 * c.bud_stropM2).toFixed(2)) });
      const m3BetonuStrop = (stropM2 * (stropCm / 100) + lawyMb * 0.06) * 1.05;
      materialy.push({ nazwa: "Beton towarowy B25 na strop i wieniec (+5% zapasu)", ilosc: Number(m3BetonuStrop.toFixed(2)), jednostka: "m³" });
      materialy.push({ nazwa: "Stal zbrojeniowa na strop i wieniec (ok. 14 kg/m²)", ilosc: Math.ceil(stropM2 * 14), jednostka: "kg" });
    }

    return {
      opisObiektu: "Stan surowy: lawy " + lawyMb + " mb, sciany nosne " + nosneNetto + " m² netto, strop " + stropM2 + " m²",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};

