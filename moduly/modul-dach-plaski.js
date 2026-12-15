window.MajsterModuly["dach-plaski"] = {
  tytul: "Dach Płaski / Taras",
  podtytul: "Klasyczny, odwrócony, taras, balast, EPDM",

  renderujFormularz(zapisanyCennik) {
    const c = {
      demontazM2: zapisanyCennik.dp_demontazM2 ?? 18,
      gruntM2: zapisanyCennik.dp_gruntM2 ?? 9,
      foliaParoM2: zapisanyCennik.dp_foliaParoM2 ?? 7,
      paroizolacjaM2: zapisanyCennik.dp_paroizolacjaM2 ?? 18,
      styropianM2: zapisanyCennik.dp_styropianM2 ?? 20,
      papaSamoprzylepnaM2: zapisanyCennik.dp_papaSamoprzylepnaM2 ?? 20,
      papaNawierzchniowaM2: zapisanyCennik.dp_papaNawierzchniowaM2 ?? 35,
      membranaEpdmM2: zapisanyCennik.dp_membranaEpdmM2 ?? 42,
      szlamHydroM2: zapisanyCennik.dp_szlamHydroM2 ?? 38,
      geowlokninaKubelM2: zapisanyCennik.dp_geowlokninaKubelM2 ?? 12,
      balastZwirM2: zapisanyCennik.dp_balastZwirM2 ?? 22,
      tarasWspornikiM2: zapisanyCennik.dp_tarasWspornikiM2 ?? 85,
      dachZielonyM2: zapisanyCennik.dp_dachZielonyM2 ?? 65,
      attykaMb: zapisanyCennik.dp_attykaMb ?? 45,
      blachaAttykaMb: zapisanyCennik.dp_blachaAttykaMb ?? 38,
      scianaMb: zapisanyCennik.dp_scianaMb ?? 30,
      kominSzt: zapisanyCennik.dp_kominSzt ?? 350,
      lejSzt: zapisanyCennik.dp_lejSzt ?? 150,
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="space-y-4">
          <h2>1. Wymiary dachu / tarasu</h2>
          <div class="grid grid-cols-2 text-sm">
            <div><label>Długość (m)</label><input id="dp-dl" type="number" step="0.01" value="8.04" oninput="przeliczAktywnyModul()"></div>
            <div><label>Szerokość (m)</label><input id="dp-sz" type="number" step="0.01" value="1.70" oninput="przeliczAktywnyModul()"></div>
            <div><label>Attyki obwód (mb)</label><input id="dp-attyka-mb" type="number" step="0.01" value="11.44" oninput="przeliczAktywnyModul()"></div>
            <div><label>Ściana budynku (mb)</label><input id="dp-sciana-mb" type="number" step="0.01" value="8.04" oninput="przeliczAktywnyModul()"></div>
            <div><label>Kominy / Wyłazy pow. (m²)</label><input id="dp-komin-m2" type="number" step="0.1" value="0" oninput="przeliczAktywnyModul()"></div>
            <div><label>Kominy / Wyłazy (szt.)</label><input id="dp-komin-szt" type="number" value="0" oninput="przeliczAktywnyModul()"></div>
            <div><label>Wpusty / Leje / Rzygacze (szt.)</label><input id="dp-leje" type="number" value="1" oninput="przeliczAktywnyModul()"></div>
            <div><label>Wys. wywinięcia attyki (m)</label><input id="dp-wys-attyka" type="number" step="0.1" value="0.5" oninput="przeliczAktywnyModul()"></div>
          </div>

          <div class="space-y-3" style="border-top:1px solid #22262c; padding-top:12px;">
            <div>
              <div class="flex justify-between"><span>Odpad + zakłady izolacji:</span><strong id="dp-odpad-txt" style="color:#b4f02e;">20%</strong></div>
              <input id="dp-odpad" type="range" min="10" max="30" value="20" oninput="document.getElementById('dp-odpad-txt').textContent=this.value+'%'; przeliczAktywnyModul()">
            </div>
            <div>
              <div class="flex justify-between"><span>Grubość termoizolacji bazy (EPS/XPS):</span><strong id="dp-styro-txt" style="color:#b4f02e;">10 cm</strong></div>
              <input id="dp-styro-cm" type="range" min="5" max="30" step="5" value="10" oninput="document.getElementById('dp-styro-txt').textContent=this.value+' cm'; przeliczAktywnyModul()">
            </div>
            <div>
              <div class="flex justify-between"><span>Nachylenie klinów spadkowych:</span><strong id="dp-spadek-txt" style="color:#b4f02e;">3%</strong></div>
              <input id="dp-spadek-pct" type="range" min="1" max="5" step="0.5" value="3" oninput="document.getElementById('dp-spadek-txt').textContent=this.value+'%'; przeliczAktywnyModul()">
            </div>
          </div>

          <div class="space-y-2 text-sm" style="border-top:1px solid #22262c; padding-top:12px;">
            <div style="color:#b4f02e; font-weight:700; font-size:12px;">ZAZNACZ WARSTWY (PTASZKI):</div>
            <label class="flex items-center gap-2"><input id="dp-rob-demontaz" type="checkbox" onchange="przeliczAktywnyModul()"> Zerwanie i utylizacja starego pokrycia</label>
            <label class="flex items-center gap-2"><input id="dp-rob-grunt" type="checkbox" checked onchange="przeliczAktywnyModul()"> Gruntowanie podłoża</label>
            <label class="flex items-center gap-2"><input id="dp-rob-folia-paro" type="checkbox" onchange="przeliczAktywnyModul()"> Paroizolacja: Folia PE + taśma butylowa</label>
            <label class="flex items-center gap-2"><input id="dp-rob-paro" type="checkbox" checked onchange="przeliczAktywnyModul()"> Paroizolacja: Papa podkładowa zgrzewalna</label>
            <label class="flex items-center gap-2"><input id="dp-rob-styro" type="checkbox" checked onchange="przeliczAktywnyModul()"> Termoizolacja (baza + kliny spadkowe)</label>
            <label class="flex items-center gap-2"><input id="dp-odwrocony" type="checkbox" onchange="przeliczAktywnyModul()"> Układ dachu odwróconego (XPS na hydroizolacji)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-samo" type="checkbox" checked onchange="przeliczAktywnyModul()"> Papa podkładowa samoprzylepna (10 m²)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-naw" type="checkbox" checked onchange="przeliczAktywnyModul()"> Papa nawierzchniowa 5,2 mm (rolka 5 m²)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-epdm" type="checkbox" onchange="przeliczAktywnyModul()"> Membrana EPDM / PVC (zgrzewana/klejona)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-szlam" type="checkbox" onchange="przeliczAktywnyModul()"> Hydroizolacja płynna / szlam 2x (pod płytki)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-geokubel" type="checkbox" onchange="przeliczAktywnyModul()"> Geowłóknina separacyjna + folia kubełkowa</label>
            <label class="flex items-center gap-2"><input id="dp-rob-zwir" type="checkbox" onchange="przeliczAktywnyModul()"> Balast ze żwiru płukanego (warstwa 5 cm)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-wsporniki" type="checkbox" onchange="przeliczAktywnyModul()"> Płyty tarasowe na wspornikach regulowanych</label>
            <label class="flex items-center gap-2"><input id="dp-rob-zielony" type="checkbox" onchange="przeliczAktywnyModul()"> Dach zielony ekstensywny (substrat + rozchodnik)</label>
            <label class="flex items-center gap-2"><input id="dp-rob-attyka" type="checkbox" checked onchange="przeliczAktywnyModul()"> Ocieplenie i wywinięcie na attyki</label>
            <label class="flex items-center gap-2"><input id="dp-rob-blacha-attyka" type="checkbox" onchange="przeliczAktywnyModul()"> Obróbka blacharska czapek attyk</label>
            <label class="flex items-center gap-2"><input id="dp-dwustronny" type="checkbox" onchange="przeliczAktywnyModul()"> Spadek w 2 strony (kalenica pośrodku)</label>
          </div>
        </section>

        <section class="space-y-2 text-sm">
          <h2>2. Twój cennik robocizny (zł)</h2>
          <div class="pole-wiersz"><span>Demontaż starej papy (zł/m²)</span><input id="c-dp-demontaz" type="number" value="${c.demontazM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Gruntowanie (zł/m²)</span><input id="c-dp-grunt" type="number" value="${c.gruntM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Folia paroizolacyjna PE (zł/m²)</span><input id="c-dp-folia-paro" type="number" value="${c.foliaParoM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Papa paroizolacja (zł/m²)</span><input id="c-dp-paro" type="number" value="${c.paroizolacjaM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Styropian / XPS + spadki (zł/m²)</span><input id="c-dp-styro" type="number" value="${c.styropianM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Papa samoprzylepna (zł/m²)</span><input id="c-dp-samo" type="number" value="${c.papaSamoprzylepnaM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Papa nawierzchniowa 5,2 (zł/m²)</span><input id="c-dp-naw" type="number" value="${c.papaNawierzchniowaM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Membrana EPDM / PVC (zł/m²)</span><input id="c-dp-epdm" type="number" value="${c.membranaEpdmM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Hydroizolacja płynna / szlam (zł/m²)</span><input id="c-dp-szlam" type="number" value="${c.szlamHydroM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Geowłóknina + kubełkowa (zł/m²)</span><input id="c-dp-geokubel" type="number" value="${c.geowlokninaKubelM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Rozłożenie balastu żwiru (zł/m²)</span><input id="c-dp-zwir" type="number" value="${c.balastZwirM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Płyty na wspornikach (zł/m²)</span><input id="c-dp-wsporniki" type="number" value="${c.tarasWspornikiM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Dach zielony komplet (zł/m²)</span><input id="c-dp-zielony" type="number" value="${c.dachZielonyM2}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Attyka ocieplenie + izolacja (zł/mb)</span><input id="c-dp-attyka" type="number" value="${c.attykaMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Obróbka blacharska czapki (zł/mb)</span><input id="c-dp-blacha-attyka" type="number" value="${c.blachaAttykaMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Wywinięcie na ścianę (zł/mb)</span><input id="c-dp-sciana" type="number" value="${c.scianaMb}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Obróbka komina / wyłazu (zł/szt.)</span><input id="c-dp-komin" type="number" value="${c.kominSzt}" oninput="przeliczAktywnyModul()" class="w-24"></div>
          <div class="pole-wiersz"><span>Montaż wpustu / rzygacza (zł/szt.)</span><input id="c-dp-lej" type="number" value="${c.lejSzt}" oninput="przeliczAktywnyModul()" class="w-24"></div>
        </section>
      </div>
    `;
  },

  pobierzAktualnyCennik() {
    return {
      dp_demontazM2: Number(document.getElementById("c-dp-demontaz").value),
      dp_gruntM2: Number(document.getElementById("c-dp-grunt").value),
      dp_foliaParoM2: Number(document.getElementById("c-dp-folia-paro").value),
      dp_paroizolacjaM2: Number(document.getElementById("c-dp-paro").value),
      dp_styropianM2: Number(document.getElementById("c-dp-styro").value),
      dp_papaSamoprzylepnaM2: Number(document.getElementById("c-dp-samo").value),
      dp_papaNawierzchniowaM2: Number(document.getElementById("c-dp-naw").value),
      dp_membranaEpdmM2: Number(document.getElementById("c-dp-epdm").value),
      dp_szlamHydroM2: Number(document.getElementById("c-dp-szlam").value),
      dp_geowlokninaKubelM2: Number(document.getElementById("c-dp-geokubel").value),
      dp_balastZwirM2: Number(document.getElementById("c-dp-zwir").value),
      dp_tarasWspornikiM2: Number(document.getElementById("c-dp-wsporniki").value),
      dp_dachZielonyM2: Number(document.getElementById("c-dp-zielony").value),
      dp_attykaMb: Number(document.getElementById("c-dp-attyka").value),
      dp_blachaAttykaMb: Number(document.getElementById("c-dp-blacha-attyka").value),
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
    const spadekPct = Number(document.getElementById("dp-spadek-pct").value) || 3;

    const robDemontaz = document.getElementById("dp-rob-demontaz").checked;
    const robGrunt = document.getElementById("dp-rob-grunt").checked;
    const robFoliaParo = document.getElementById("dp-rob-folia-paro").checked;
    const robParo = document.getElementById("dp-rob-paro").checked;
    const robStyro = document.getElementById("dp-rob-styro").checked;
    const odwrocony = document.getElementById("dp-odwrocony").checked;
    const robSamo = document.getElementById("dp-rob-samo").checked;
    const robNaw = document.getElementById("dp-rob-naw").checked;
    const robEpdm = document.getElementById("dp-rob-epdm").checked;
    const robSzlam = document.getElementById("dp-rob-szlam").checked;
    const robGeokubel = document.getElementById("dp-rob-geokubel").checked;
    const robZwir = document.getElementById("dp-rob-zwir").checked;
    const robWsporniki = document.getElementById("dp-rob-wsporniki").checked;
    const robZielony = document.getElementById("dp-rob-zielony").checked;
    const robAttyka = document.getElementById("dp-rob-attyka").checked;
    const robBlachaAttyka = document.getElementById("dp-rob-blacha-attyka").checked;
    const dwustronny = document.getElementById("dp-dwustronny").checked;

    const c = this.pobierzAktualnyCennik();
    const powNetto = Math.max(0, Number((dl * sz - kominM2).toFixed(2)));
    const powWywiniec = (attykaMb + scianaMb) * wysAttyka;
    const mnoznikOdpad = 1 + odpadPct / 100;
    const powIzolacjiZOdpadami = (powNetto + powWywiniec) * mnoznikOdpad;

    const pozycjeRobocizny = [];
    const materialy = [];

    if (robDemontaz) {
      pozycjeRobocizny.push({ nazwa: "Zerwanie i utylizacja starego pokrycia", ilosc: powNetto, jednostka: "m²", stawka: c.dp_demontazM2, wartosc: Number((powNetto * c.dp_demontazM2).toFixed(2)) });
    }
    if (robGrunt) {
      pozycjeRobocizny.push({ nazwa: "Gruntowanie podloza", ilosc: powNetto, jednostka: "m²", stawka: c.dp_gruntM2, wartosc: Number((powNetto * c.dp_gruntM2).toFixed(2)) });
      materialy.push({ nazwa: "Grunt bitumiczny / systemowy (wiadro 10 kg)", ilosc: Math.max(1, Math.ceil(((powNetto + powWywiniec) * 0.25) / 10)), jednostka: "wiadro" });
    }
    if (robFoliaParo) {
      pozycjeRobocizny.push({ nazwa: "Folia paroizolacyjna PE + klejenie zakladow", ilosc: powNetto, jednostka: "m²", stawka: c.dp_foliaParoM2, wartosc: Number((powNetto * c.dp_foliaParoM2).toFixed(2)) });
      materialy.push({ nazwa: "Folia paroizolacyjna PE 0,2/0,3 mm (rolka 50 m² + 15% zaklady)", ilosc: Math.ceil(((powNetto + powWywiniec) * 1.15) / 50), jednostka: "rolka" });
      materialy.push({ nazwa: "Tasma butylowa / aluminiowa do paroizolacji (rolka 25 mb)", ilosc: Math.max(1, Math.ceil((powNetto * 0.6) / 25)), jednostka: "rolka" });
    }
    if (robParo) {
      pozycjeRobocizny.push({ nazwa: "Papa podkladowa zgrzewalna (paroizolacja)", ilosc: powNetto, jednostka: "m²", stawka: c.dp_paroizolacjaM2, wartosc: Number((powNetto * c.dp_paroizolacjaM2).toFixed(2)) });
      materialy.push({ nazwa: "Papa podkladowa zgrzewalna (rolka 10 m²)", ilosc: Math.ceil(powIzolacjiZOdpadami / 10), jednostka: "rolka" });
    }
    if (robStyro) {
      const typIzolacji = odwrocony ? "Styrodur XPS (dach odwrocony)" : "Styropian EPS 100 / XPS";
      pozycjeRobocizny.push({ nazwa: typIzolacji + " baza " + styroCm + " cm + spadki " + spadekPct + "%", ilosc: powNetto, jednostka: "m²", stawka: c.dp_styropianM2, wartosc: Number((powNetto * c.dp_styropianM2).toFixed(2)) });

      const krotszyBok = Math.min(dl, sz);
      const dlSpadku = dwustronny ? krotszyBok / 2 : krotszyBok;
      const srGruboscKlinaM = (2 + (2 + dlSpadku * 100 * (spadekPct / 100))) / 2 / 100;
      const powKlejenia = powNetto * 2 + (robAttyka ? attykaMb * wysAttyka : 0);

      materialy.push({ nazwa: typIzolacji + " baza " + styroCm + " cm (paczka 0,3 m³)", ilosc: Math.ceil((powNetto * (styroCm / 100) * 1.08) / 0.3), jednostka: "paczka" });
      materialy.push({ nazwa: "Kliny spadkowe " + spadekPct + "% (start 2 cm, plyty 1x1 m)", ilosc: Number((powNetto * srGruboscKlinaM * 1.1).toFixed(2)), jednostka: "m³" });
      if (!odwrocony) {
        materialy.push({ nazwa: "Klej poliuretanowy PU do termoizolacji (750 ml)", ilosc: Math.ceil((powKlejenia / 5.5) * 1.15), jednostka: "puszka" });
      }
    }
    if (robSamo) {
      pozycjeRobocizny.push({ nazwa: "Papa podkladowa samoprzylepna", ilosc: powNetto, jednostka: "m²", stawka: c.dp_papaSamoprzylepnaM2, wartosc: Number((powNetto * c.dp_papaSamoprzylepnaM2).toFixed(2)) });
      materialy.push({ nazwa: "Papa podkladowa samoprzylepna (rolka 10 m²)", ilosc: Math.ceil(powIzolacjiZOdpadami / 10), jednostka: "rolka" });
    }
    if (robNaw) {
      pozycjeRobocizny.push({ nazwa: "Papa nawierzchniowa 5,2 mm", ilosc: powNetto, jednostka: "m²", stawka: c.dp_papaNawierzchniowaM2, wartosc: Number((powNetto * c.dp_papaNawierzchniowaM2).toFixed(2)) });
      materialy.push({ nazwa: "Papa nawierzchniowa 5,2 mm (rolka 5 m²)", ilosc: Math.ceil(powIzolacjiZOdpadami / 5), jednostka: "rolka" });
    }
    if (robEpdm) {
      pozycjeRobocizny.push({ nazwa: "Membrana dachowa EPDM / PVC", ilosc: powNetto, jednostka: "m²", stawka: c.dp_membranaEpdmM2, wartosc: Number((powNetto * c.dp_membranaEpdmM2).toFixed(2)) });
      materialy.push({ nazwa: "Membrana EPDM / PVC (z zakladami i wywinieciem)", ilosc: Number(powIzolacjiZOdpadami.toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Klej kontaktowy / uszczelniacz systemowy EPDM", ilosc: Math.max(1, Math.ceil(powNetto / 25)), jednostka: "op." });
    }
    if (robSzlam) {
      pozycjeRobocizny.push({ nazwa: "Hydroizolacja plynna / szlam mineralny 2x", ilosc: powNetto, jednostka: "m²", stawka: c.dp_szlamHydroM2, wartosc: Number((powNetto * c.dp_szlamHydroM2).toFixed(2)) });
      materialy.push({ nazwa: "Hydroizolacja dwuskladnikowa / plynna (wiadro 20 kg - ~3,5 kg/m²)", ilosc: Math.ceil(((powNetto + powWywiniec) * 3.5) / 20), jednostka: "wiadro" });
      materialy.push({ nazwa: "Tasma uszczelniajaca naroznikowa (rolka 50 mb)", ilosc: Math.max(1, Math.ceil((attykaMb + scianaMb) / 50)), jednostka: "rolka" });
    }
    if (robGeokubel) {
      pozycjeRobocizny.push({ nazwa: "Geowloknina separacyjna + folia kubelkowa", ilosc: powNetto, jednostka: "m²", stawka: c.dp_geowlokninaKubelM2, wartosc: Number((powNetto * c.dp_geowlokninaKubelM2).toFixed(2)) });
      materialy.push({ nazwa: "Geowloknina 300g/m² (rolka 50 m²)", ilosc: Math.ceil((powNetto * 1.15) / 50), jednostka: "rolka" });
      materialy.push({ nazwa: "Folia kubelkowa drenazowa (rolka 40 m²)", ilosc: Math.ceil((powNetto * 1.12) / 40), jednostka: "rolka" });
    }
    if (robZwir) {
      pozycjeRobocizny.push({ nazwa: "Rozlozenie balastu ze zwiru plukanego (5 cm)", ilosc: powNetto, jednostka: "m²", stawka: c.dp_balastZwirM2, wartosc: Number((powNetto * c.dp_balastZwirM2).toFixed(2)) });
      materialy.push({ nazwa: "Zwir plukany frakcja 16-32 mm (warstwa 5 cm ~90 kg/m²)", ilosc: Number((powNetto * 0.09).toFixed(2)), jednostka: "tona" });
    }
    if (robWsporniki) {
      pozycjeRobocizny.push({ nazwa: "Ulozenie plyt tarasowych na wspornikach", ilosc: powNetto, jednostka: "m²", stawka: c.dp_tarasWspornikiM2, wartosc: Number((powNetto * c.dp_tarasWspornikiM2).toFixed(2)) });
      materialy.push({ nazwa: "Plyty tarasowe gresowe/betonowe 2-3 cm (+8% docinki)", ilosc: Number((powNetto * 1.08).toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Wsporniki tarasowe regulowane (~4,5 szt./m²)", ilosc: Math.ceil(powNetto * 4.5), jednostka: "szt." });
    }
    if (robZielony) {
      pozycjeRobocizny.push({ nazwa: "Wykonanie dachu zielonego (substrat + rozchodnik)", ilosc: powNetto, jednostka: "m²", stawka: c.dp_dachZielonyM2, wartosc: Number((powNetto * c.dp_dachZielonyM2).toFixed(2)) });
      materialy.push({ nazwa: "Mata drenazowo-retencyjna + geowloknina filtracyjna", ilosc: Number((powNetto * 1.12).toFixed(2)), jednostka: "m²" });
      materialy.push({ nazwa: "Substrat ekstensywny (warstwa 8 cm + 15% osiadania)", ilosc: Number((powNetto * 0.08 * 1.15).toFixed(2)), jednostka: "m³" });
      materialy.push({ nazwa: "Maty wegetacyjne z rozchodnika (+5% zapasu)", ilosc: Number((powNetto * 1.05).toFixed(2)), jednostka: "m²" });
    }
    if (robAttyka && attykaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Ocieplenie i obrobka pionowa attyk", ilosc: attykaMb, jednostka: "mb", stawka: c.dp_attykaMb, wartosc: Number((attykaMb * c.dp_attykaMb).toFixed(2)) });
      materialy.push({ nazwa: "Styropian / XPS na attyke 10 cm (paczka 0,3 m³)", ilosc: Math.ceil((attykaMb * wysAttyka * 0.1 * 1.08) / 0.3), jednostka: "paczka" });
    }
    if (robBlachaAttyka && attykaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka blacharska czapek attyk", ilosc: attykaMb, jednostka: "mb", stawka: c.dp_blachaAttykaMb, wartosc: Number((attykaMb * c.dp_blachaAttykaMb).toFixed(2)) });
      materialy.push({ nazwa: "Obrobka blacharska attyki (pasy 2 mb + 10% zaklad)", ilosc: Math.ceil((attykaMb * 1.1) / 2), jednostka: "szt." });
    }
    if (scianaMb > 0) {
      pozycjeRobocizny.push({ nazwa: "Wywinięcie izolacji na sciane budynku", ilosc: scianaMb, jednostka: "mb", stawka: c.dp_scianaMb, wartosc: Number((scianaMb * c.dp_scianaMb).toFixed(2)) });
    }
    if (kominSzt > 0) {
      pozycjeRobocizny.push({ nazwa: "Obrobka kominow / wylazow dachowych", ilosc: kominSzt, jednostka: "szt.", stawka: c.dp_kominSzt, wartosc: Number((kominSzt * c.dp_kominSzt).toFixed(2)) });
    }
    if (leje > 0) {
      pozycjeRobocizny.push({ nazwa: "Montaz wpustow / lejow / rzygaczy", ilosc: leje, jednostka: "szt.", stawka: c.dp_lejSzt, wartosc: Number((leje * c.dp_lejSzt).toFixed(2)) });
      materialy.push({ nazwa: "Wpust dachowy / attykowy / rzygacz z kolnierzem", ilosc: leje, jednostka: "szt." });
    }

    return {
      opisObiektu: "Dach plaski / Taras " + dl + "m x " + sz + "m (" + powNetto + " m² netto)",
      pozycjeRobocizny: pozycjeRobocizny,
      materialy: materialy,
    };
  },
};
