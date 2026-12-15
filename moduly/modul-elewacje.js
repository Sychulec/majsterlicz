window.MajsterModuly["elewacje"] = {
  tytul: "Elewacje",
  podtytul: "Styropian, wełna, glify, lamele, tynk",

  renderujFormularz(zapisanyCennik) {
    const c = {
      ocieplenieKompletM2: zapisanyCennik.el_ocieplenieKompletM2 ?? 135,
      cokolM2: zapisanyCennik.el_cokolM2 ?? 145,
      glifyMb: zapisanyCennik.el_glifyMb ?? 35,
      lameleM2: zapisanyCennik.el_lameleM2 ?? 160,
      bonieMb: zapisanyCennik.el_bonieMb ?? 25,
      parapetyMb: zapisanyCennik.el_parapetyMb ?? 45,
      podbitkaMb: zapisanyCennik.el_podbitkaMb ?? 65,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="space-y-4">
          <h2>1. Wymiary elewacji i detali</h2>
          <div class="grid grid-cols-2 text-sm">
            <div>
              <label>Materiał ocieplenia</label>
              <select id="el-material-typ" onchange="przeliczAktywnyModul()">
                <option value="styropian" selected>Styropian fasadowy EPS</option>
                <option value="welna">Wełna mineralna elewacyjna</option>
              </select>
            </div>
            <div><label>Pow. ścian brutto (m²)</label><input id="el-sciany-m2" type="number" step="0.1" value="180" oninput="przeliczAktywnyModul()"></div>
            <div><label>Pow. okien i drzwi (m²)</label><input id="el-okna-m2" type="number" step="0.1" value="28" oninput="przeliczAktywnyModul()"></div>
            <div><label>Obwód glifów okiennych (mb)</label><input id="el-glify-mb" type="number" step="0.1" value="68" oninput="przeliczAktywnyModul()"></div>
            <div><label>Narożniki zewnętrzne (mb)</label><input id="el-narozniki-mb" type="number" step="0.1" value="28" oninput="przeliczAktywnyModul()"></div>
            <div><label>Listwa startowa / Obwód (mb)</label><input id="el-start-mb" type="number" step="0.1" value="44" oninput="przeliczAktywnyModul()"></div>
            <div><label>Cokół XPS (m²)</label><input id="el-cokol-m2" type="number" step="0.1" value="18" oninput="przeliczAktywnyModul()"></div>
            <div><label>Okładzina drewnopodobna / lamele (m²)</label><input id="el-lamele-m2" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()"></div>
            <div><label>Bonie elewacyjne (mb)</label><input id="el-bonie-mb" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()"></div>
            <div><label>Parapety zewnętrzne (mb)</label><input id="el-parapety-mb" type="number" step="0.1" value="16" oninput="przeliczAktywnyModul()"></div>
            <div><label>Podbitka dachowa (mb)</label><input id="el-podbitka-mb" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()"></div>
          </div>

          <div class="space-y-3" style="border-top:1px solid #22262c; padding-top:12px;">
            <div>
              <div class="flex justify-between"><span>Grubość izolacji:</span><strong id="el-styro-txt" style="color:#b4f02e;">20 cm</strong></div>
              <input id="el-styro-cm" type="range" min="10" max="30" step="2" value="20" oninput="document.getElementById('el-styro-txt').textContent=this.value+' cm'; przeliczAktywnyModul()">
            </div>
            <div>
              <div class="flex justify-between"><span>Kołkowanie (szt./m²):</span><strong id="el-kolki-txt" style="color:#b4f02e;">6 szt./m²</strong></div>
              <input id="el-kolki-m2" type="range" min="4" max="10" step="1" value="6" oninput="document.getElementById('el-kolki-txt').textContent=this.value+' szt./m²'; przeliczAktywnyModul()">
            </div>
            <div>
              <div class="flex justify-between"><span>Zapas na odpad i docinki:</span><strong id="el-odpad-txt" style="color:#b4f02e;">8%</strong></div>
              <input id="el-odpad" type="range" min="5" max="15" step="1" value="8" oninput="document.getElementById('el-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()">
            </div>
          </div>

          <div class="space-y-2 text-sm" style="border-top:1px solid #22262c; padding-top:12px;">
            <label class="flex items-center gap-2"><input id="el-rob-ocieplenie" type="checkbox" checked onchange="przeliczAktywnyModul()"> Kompleksowe ocieplenie (izolacja + kołki + 2x klej + siatka + tynk)</label>
            <label class="flex items-center gap-2"><input id="el-rob-glify" type="checkbox" checked onchange="przeliczAktywnyModul()"> Obróbka glifów okiennych (listwy APU + narożniki)</label>
            <label class="flex items-center gap-2"><input id="el-rob-cokol" type="checkbox" checked onchange="przeliczAktywnyModul()"> Ocieplenie i tynk cokołu (XPS + mozaika)</label>
            <label class="flex items-center gap-2"><input id="el-rob-lamele" type="checkbox" checked onchange="przeliczAktywnyModul()"> Montaż okładziny drewnopodobnej / lameli</label>
          </div>
        </section>

        <section class="space-y-2 text-sm">
          <h2>2. Twój cennik robocizny (zł)</h2>
          <div class="pole-wiersz"><span>Ocieplenie komplet (zł/m²)</span><input id="c-el-komplet" type="number" value="${c.ocieplenieKompletM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Cokół z mozaiką (zł/m²)</span><input id="c-el-cokol" type="number" value="${c.cokolM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Obróbka glifów (zł/mb)</span><input id="c-el-glify" type="number" value="${c.glifyMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Okładzina drewnopodobna / lamele (zł/m²)</span><input id="c-el-lamele" type="number" value="${c.lameleM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Wykonanie boni elewacyjnych (zł/mb)</span><input id="c-el-bonie" type="number" value="${c.bonieMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Parapety zewnętrzne (zł/mb)</span><input id="c-el-parapety" type="number" value="${c.parapetyMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Podbitka dachowa (zł/mb)</span><input id="c-el-podbitka" type="number" value="${c.podbitkaMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
        </section>
      </div>
    `;
  },
  pobierzAktualnyCennik() {
    return {
      el_ocieplenieKompletM2: Number(document.getElementById("c-el-komplet").value),
      el_cokolM2: Number(document.getElementById("c-el-cokol").value),
      el_glifyMb: Number(document.getElementById("c-el-glify").value),
      el_lameleM2: Number(document.getElementById("c-el-lamele").value),
      el_bonieMb: Number(document.getElementById("c-el-bonie").value),
      el_parapetyMb: Number(document.getElementById("c-el-parapety").value),
      el_podbitkaMb: Number(document.getElementById("c-el-podbitka").value),
    };
  },

  oblicz() {
    const matTyp = document.getElementById("el-material-typ").value;
    const scianyBrutto = Number(document.getElementById("el-sciany-m2").value) || 0;
    const oknaM2 = Number(document.getElementById("el-okna-m2").value) || 0;
    const glifyMb = Number(document.getElementById("el-glify-mb").value) || 0;
    const naroznikiMb = Number(document.getElementById("el-narozniki-mb").value) || 0;
    const startMb = Number(document.getElementById("el-start-mb").value) || 0;
    const cokolM2 = Number(document.getElementById("el-cokol-m2").value) || 0;
    const lameleM2 = Number(document.getElementById("el-lamele-m2").value) || 0;
    const bonieMb = Number(document.getElementById("el-bonie-mb").value) || 0;
    const parapetyMb = Number(document.getElementById("el-parapety-mb").value) || 0;
    const podbitkaMb = Number(document.getElementById("el-podbitka-mb").value) || 0;

    const styroCm = Number(document.getElementById("el-styro-cm").value) || 20;
    const kolkiNaM2 = Number(document.getElementById("el-kolki-m2").value) || 6;
    const odpadPct = Number(document.getElementById("el-odpad").value) || 8;

    const robOcieplenie = document.getElementById("el-rob-ocieplenie").checked;
    const robGlify = document.getElementById("el-rob-glify").checked;
    const robCokol = document.getElementById("el-rob-cokol").checked;
    const robLamele = document.getElementById("el-rob-lamele").checked;

    const c = this.pobierzAktualnyCennik();
    const scianyNetto = Math.max(0, Number((scianyBrutto - oknaM2).toFixed(2)));
    const mnoznikOdpad = 1 + odpadPct / 100;
    const czyWelna = matTyp === "welna";
    const nazwaIzolacji = czyWelna ? "Welna elewacyjna" : "Styropian fasadowy";

    const pozycjeRobocizny = [];
    if (robOcieplenie && scianyNetto > 0) {
      pozycjeRobocizny.push({ nazwa: "Ocieplenie elewacji (" + nazwaIzolacji + " " + styroCm + " cm)", ilosc: scianyNetto, jednostka: "m²", stawka: c.el_ocieplenieKompletM2, wartosc: Number((scianyNetto * c.el_ocieplenieKompletM2).toFixed(2)) });
    }
    if (robCokol && cokolM2 > 0) {
      pozycjeRobocizny.push({ nazwa: "Ocieplenie cokolu XPS + tynk mozaikowy", ilosc: cokolM2, jednostka: "m²", stawka: c.el_cokolM2, wartosc: Number((cokolM2 * c.el_cokolM2).toFixed(2)) });
    }
    if (robGlify && glifyMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka glifow okiennych i drzwiowych", ilosc: glifyMb, jednostka: "mb", stawka: c.el_glifyMb, wartosc: Number((glifyMb * c.el_glifyMb).toFixed(2)) });
    }
    if (robLamele && lameleM2 > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz okladziny drewnopodobnej / lameli", ilosc: lameleM2, jednostka: "m²", stawka: c.el_lameleM2, wartosc: Number((lameleM2 * c.el_lameleM2).toFixed(2)) });
    }
    if (bonieMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Wykonanie boni elewacyjnych", ilosc: bonieMb, jednostka: "mb", stawka: c.el_bonieMb, wartosc: Number((bonieMb * c.el_bonieMb).toFixed(2)) });
    }
    if (parapetyMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz parapetow zewnetrznych", ilosc: parapetyMb, jednostka: "mb", stawka: c.el_parapetyMb, wartosc: Number((parapetyMb * c.el_parapetyMb).toFixed(2)) });
    }
    if (podbitkaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz podbitki dachowej", ilosc: podbitkaMb, jednostka: "mb", stawka: c.el_podbitkaMb, wartosc: Number((podbitkaMb * c.el_podbitkaMb).toFixed(2)) });
    }

    const materialy = [];
    if (robOcieplenie && scianyNetto > 0) {
      if (czyWelna) {
        materialy.push({ nazwa: "Welna mineralna elewacyjna " + styroCm + " cm (z odpadem " + odpadPct + "%)", ilosc: Number((scianyNetto * mnoznikOdpad).toFixed(2)), jednostka: "m²" });
        materialy.push({ nazwa: "Zaprawa klejowa do welny (worek 25 kg - ~11 kg/m²)", ilosc: Math.ceil(((scianyNetto * 11 + glifyMb * 1.5) * 1.05) / 25), jednostka: "worek" });
        materialy.push({ nazwa: "Kolki elewacyjne z trzpieniem stalowym (" + kolkiNaM2 + " szt./m² + 5%)", ilosc: Math.ceil(scianyNetto * kolkiNaM2 * 1.05), jednostka: "szt." });
      } else {
        materialy.push({ nazwa: "Styropian fasadowy " + styroCm + " cm (paczka 0,3 m³)", ilosc: Math.ceil((scianyNetto * (styroCm / 100) * mnoznikOdpad) / 0.3), jednostka: "paczka" });
        materialy.push({ nazwa: "Zaprawa klejowa do styropianu i siatki (worek 25 kg - ~9 kg/m²)", ilosc: Math.ceil(((scianyNetto * 9 + glifyMb * 1.5) * 1.05) / 25), jednostka: "worek" });
        materialy.push({ nazwa: "Kolki elewacyjne (" + kolkiNaM2 + " szt./m² + 5%)", ilosc: Math.ceil(scianyNetto * kolkiNaM2 * 1.05), jednostka: "szt." });
      }

      materialy.push({ nazwa: "Siatka elewacyjna (rolka 50 m² -> realnie 45 m²)", ilosc: Math.ceil((scianyNetto + glifyMb * 0.25) / 45), jednostka: "rolka" });
      if (startMb > 0) {
        materialy.push({ nazwa: "Listwa startowa cokolowa (odcinki 2,5 mb)", ilosc: Math.ceil((startMb * 1.05) / 2.5), jednostka: "szt." });
      }
      if (naroznikiMb + glifyMb > 0) {
        materialy.push({ nazwa: "Naroznik z siatka (odcinki 2,5 mb)", ilosc: Math.ceil(((naroznikiMb + glifyMb) * 1.08) / 2.5), jednostka: "szt." });
      }
      if (robGlify && glifyMb > 0) {
        materialy.push({ nazwa: "Listwa przyokienna APU (odcinki 2,4 mb)", ilosc: Math.ceil((glifyMb * 1.05) / 2.4), jednostka: "szt." });
        materialy.push({ nazwa: "Izolacja na glify 2-3 cm (paczka 0,3 m³)", ilosc: Math.max(1, Math.ceil((glifyMb * 0.2 * 0.03) / 0.3)), jednostka: "paczka" });
      }
      const powTynku = Math.max(0, scianyNetto - (robLamele ? lameleM2 : 0)) + glifyMb * 0.2;
      materialy.push({ nazwa: "Grunt kwarcowy pod tynk (wiadro 15 kg)", ilosc: Math.max(1, Math.ceil((powTynku * 0.3) / 15)), jednostka: "wiadro" });
      materialy.push({ nazwa: (czyWelna ? "Tynk silikonowy / silikatowy 1,5 mm" : "Tynk elewacyjny 1,5 mm") + " (wiadro 25 kg)", ilosc: Math.ceil((powTynku * 2.5 * 1.05) / 25), jednostka: "wiadro" });
    }

    if (robCokol && cokolM2 > 0) {
      materialy.push({ nazwa: "Styrodur XPS na cokol (paczka 0,3 m³)", ilosc: Math.ceil((cokolM2 * 0.15 * 1.08) / 0.3), jednostka: "paczka" });
      materialy.push({ nazwa: "Tynk mozaikowy na cokol (wiadro 25 kg)", ilosc: Math.ceil((cokolM2 * 4 * 1.05) / 25), jednostka: "wiadro" });
    }

    if (robLamele && lameleM2 > 0) {
      materialy.push({ nazwa: "Okladzina drewnopodobna / lamele elewacyjne (+10% zapasu)", ilosc: Number((lameleM2 * 1.1).toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Klej dyspersyjny / systemowy do deski (wiadro 15 kg - ~3,5 kg/m²)", ilosc: Math.max(1, Math.ceil((lameleM2 * 3.5) / 15)), jednostka: "wiadro" });
    }

    if (bonieMb > 0) {
      materialy.push({ nazwa: "Listwa boniowa elewacyjna (odcinki 2 mb + 8% zapasu)", ilosc: Math.ceil((bonieMb * 1.08) / 2), jednostka: "szt." });
    }

    return {
      opisObiektu: "Elewacja " + scianyNetto + " m² netto (" + nazwaIzolacji + " " + styroCm + " cm) + glify " + glifyMb + " mb",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};
