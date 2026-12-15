const BAZA_DZIALOW = {
  "dach-plaski": {
    tytul: "Dach Płaski / Taras",
    podtytul: "Klasyczny, odwrócony, taras, balast, EPDM",
    wymiary: [
      { id: "dl", label: "Długość (m)", val: 8.04 },
      { id: "sz", label: "Szerokość (m)", val: 1.70 },
      { id: "attyka", label: "Attyki obwód (mb)", val: 11.44 },
      { id: "sciana", label: "Ściana budynku (mb)", val: 8.04 },
      { id: "kominM2", label: "Wyłączenia / Kominy (m²)", val: 0 },
      { id: "kominy", label: "Kominy / Wyłazy (szt.)", val: 0 },
      { id: "leje", label: "Wpusty / Rzygacze (szt.)", val: 1 },
      { id: "wysAtt", label: "Wys. attyki (m)", val: 0.5 },
    ],
    suwaki: [
      { id: "odpad", label: "Odpad + zakłady izolacji", min: 10, max: 30, step: 1, val: 20, unit: "%" },
      { id: "styro", label: "Grubość styropianu / XPS", min: 5, max: 30, step: 5, val: 10, unit: " cm" },
      { id: "spadek", label: "Nachylenie klinów spadkowych", min: 1, max: 5, step: 0.5, val: 3, unit: "%" },
    ],
    pozycje: [
      { id: "demontaz", nazwa: "Zerwanie starego pokrycia", jedn: "m²", stawka: 18, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: () => [] },
      { id: "grunt", nazwa: "Gruntowanie podłoża", jedn: "m²", stawka: 9, domyslne: true, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Grunt bitumiczny / systemowy (wiadro 10 kg)", ilosc: Math.max(1, Math.ceil((p * 0.25) / 10)), jednostka: "wiadro" }] },
      { id: "foliaParo", nazwa: "Paroizolacja: Folia PE + taśma", jedn: "m²", stawka: 7, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Folia paroizolacyjna PE (rolka 50 m²)", ilosc: Math.ceil((p * 1.15) / 50), jednostka: "rolka" }, { nazwa: "Taśma butylowa (rolka 25 mb)", ilosc: Math.max(1, Math.ceil((p * 0.6) / 25)), jednostka: "rolka" }] },
      { id: "papaParo", nazwa: "Paroizolacja: Papa zgrzewalna", jedn: "m²", stawka: 18, domyslne: true, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Papa podkładowa zgrzewalna (rolka 10 m²)", ilosc: Math.ceil((p * (1 + s.odpad / 100)) / 10), jednostka: "rolka" }] },
      { id: "styro", nazwa: "Termoizolacja (baza + kliny spadkowe)", jedn: "m²", stawka: 20, domyslne: true, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Styropian / XPS baza " + s.styro + " cm (paczka 0,3 m³)", ilosc: Math.ceil((p * (s.styro / 100) * 1.08) / 0.3), jednostka: "paczka" }, { nazwa: "Kliny spadkowe " + s.spadek + "%", ilosc: Number((p * ((2 + Math.min(w.dl, w.sz) * s.spadek) / 200) * 1.1).toFixed(2)), jednostka: "m³" }, { nazwa: "Klej PU do termoizolacji (750 ml)", ilosc: Math.ceil(((p * 2) / 5.5) * 1.15), jednostka: "puszka" }] },
      { id: "papaSamo", nazwa: "Papa podkładowa samoprzylepna", jedn: "m²", stawka: 20, domyslne: true, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Papa samoprzylepna (rolka 10 m²)", ilosc: Math.ceil((p * (1 + s.odpad / 100)) / 10), jednostka: "rolka" }] },
      { id: "papaNaw", nazwa: "Papa nawierzchniowa 5,2 mm", jedn: "m²", stawka: 35, domyslne: true, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Papa nawierzchniowa 5,2 mm (rolka 5 m²)", ilosc: Math.ceil((p * (1 + s.odpad / 100)) / 5), jednostka: "rolka" }] },
      { id: "epdm", nazwa: "Membrana dachowa EPDM / PVC", jedn: "m²", stawka: 42, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Membrana EPDM / PVC (+zakłady)", ilosc: Number((p * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Klej / uszczelniacz EPDM", ilosc: Math.max(1, Math.ceil(p / 25)), jednostka: "op." }] },
      { id: "szlam", nazwa: "Hydroizolacja płynna / szlam 2x", jedn: "m²", stawka: 38, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Hydroizolacja płynna / szlam (wiadro 20 kg)", ilosc: Math.ceil((p * 3.5) / 20), jednostka: "wiadro" }] },
      { id: "geokubel", nazwa: "Geowłóknina + folia kubełkowa", jedn: "m²", stawka: 12, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Geowłóknina 300g (rolka 50 m²)", ilosc: Math.ceil((p * 1.15) / 50), jednostka: "rolka" }, { nazwa: "Folia kubełkowa (rolka 40 m²)", ilosc: Math.ceil((p * 1.12) / 40), jednostka: "rolka" }] },
      { id: "zwir", nazwa: "Balast ze żwiru płukanego (5 cm)", jedn: "m²", stawka: 22, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Żwir płukany 16-32 mm (~90 kg/m²)", ilosc: Number((p * 0.09).toFixed(2)), jednostka: "tona" }] },
      { id: "wsporniki", nazwa: "Płyty tarasowe na wspornikach", jedn: "m²", stawka: 85, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Płyty tarasowe (+8% docinki)", ilosc: Number((p * 1.08).toFixed(2)), jednostka: "m²" }, { nazwa: "Wsporniki regulowane (~4,5 szt./m²)", ilosc: Math.ceil(p * 4.5), jednostka: "szt." }] },
      { id: "zielony", nazwa: "Dach zielony (substrat + rozchodnik)", jedn: "m²", stawka: 65, domyslne: false, ilosc: (w) => Math.max(0, w.dl * w.sz - w.kominM2), mat: (w, s, p) => [{ nazwa: "Substrat ekstensywny (8 cm)", ilosc: Number((p * 0.08 * 1.15).toFixed(2)), jednostka: "m³" }, { nazwa: "Maty rozchodnikowe (+5%)", ilosc: Number((p * 1.05).toFixed(2)), jednostka: "m²" }] },
      { id: "attykaOciepl", nazwa: "Ocieplenie pionowe attyk", jedn: "mb", stawka: 25, domyslne: true, ilosc: (w) => w.attyka, mat: (w) => [{ nazwa: "Styropian / XPS na attyki 10 cm (paczka 0,3 m³)", ilosc: Math.ceil((w.attyka * w.wysAtt * 0.1 * 1.08) / 0.3), jednostka: "paczka" }] },
      { id: "attykaIzol", nazwa: "Obróbka izolacyjna attyk", jedn: "mb", stawka: 25, domyslne: true, ilosc: (w) => w.attyka, mat: () => [] },
      { id: "blachaAtt", nazwa: "Obróbka blacharska czapek attyk", jedn: "mb", stawka: 38, domyslne: false, ilosc: (w) => w.attyka, mat: (w) => [{ nazwa: "Obróbka blacharska attyk (pasy 2 mb)", ilosc: Math.ceil((w.attyka * 1.1) / 2), jednostka: "szt." }] },
      { id: "sciana", nazwa: "Wywinięcie izolacji na ścianę", jedn: "mb", stawka: 30, domyslne: true, ilosc: (w) => w.sciana, mat: () => [] },
      { id: "kominy", nazwa: "Obróbka kominów i wyłazów", jedn: "szt.", stawka: 350, domyslne: true, ilosc: (w) => w.kominy, mat: () => [] },
      { id: "leje", nazwa: "Montaż wpustów, lejów i rzygaczy", jedn: "szt.", stawka: 150, domyslne: true, ilosc: (w) => w.leje, mat: (w) => [{ nazwa: "Wpust dachowy / attykowy / rzygacz", ilosc: w.leje, jednostka: "szt." }] },
    ],
  },

  "dach-skosny": {
    tytul: "Dach Skośny",
    podtytul: "Więźba, membrana, łaty, pokrycie, rynny",
    wymiary: [
      { id: "rzut", label: "Pow. rzutu poziomego (m²)", val: 140 },
      { id: "okapy", label: "Okapy / Rynny (mb)", val: 36 },
      { id: "kalenice", label: "Kalenice i grzbiety (mb)", val: 22 },
      { id: "kosze", label: "Kosze dachowe (mb)", val: 8 },
      { id: "szczyty", label: "Wiatrownice / Szczyty (mb)", val: 16 },
      { id: "kominy", label: "Liczba kominów (szt.)", val: 2 },
      { id: "okna", label: "Okna dachowe / wyłazy (szt.)", val: 3 },
    ],
    suwaki: [
      { id: "kat", label: "Kąt nachylenia połaci", min: 15, max: 55, step: 1, val: 30, unit: "°" },
      { id: "odpad", label: "Odpad pokrycia", min: 8, max: 25, step: 1, val: 15, unit: "%" },
    ],
    pozycje: [
      { id: "wiezba", nazwa: "Montaż więźby dachowej", jedn: "m²", stawka: 65, domyslne: true, ilosc: (w, s) => Number((w.rzut / Math.cos((s.kat * Math.PI) / 180)).toFixed(2)), mat: (w, s, p) => [{ nazwa: "Drewno konstrukcyjne C24 (+10%)", ilosc: Number((p * 0.045 * 1.1).toFixed(2)), jednostka: "m³" }, { nazwa: "Wkręty ciesielskie, kątowniki, gwoździe", ilosc: 1, jednostka: "kpl." }] },
      { id: "deskowanie", nazwa: "Pełne deskowanie / płyta OSB", jedn: "m²", stawka: 28, domyslne: false, ilosc: (w, s) => Number((w.rzut / Math.cos((s.kat * Math.PI) / 180)).toFixed(2)), mat: (w, s, p) => [{ nazwa: "Deska szalunkowa / OSB + papa", ilosc: Number((p * 1.1).toFixed(2)), jednostka: "m²" }] },
      { id: "membrana", nazwa: "Membrana + kontrłaty i łaty", jedn: "m²", stawka: 25, domyslne: true, ilosc: (w, s) => Number((w.rzut / Math.cos((s.kat * Math.PI) / 180)).toFixed(2)), mat: (w, s, p) => [{ nazwa: "Membrana dachowa (rolka 75 m²)", ilosc: Math.ceil((p * 1.15) / 75), jednostka: "rolka" }, { nazwa: "Łaty 4x5 + kontrłaty 2,5x5 (+8%)", ilosc: Math.ceil(p * 4.4 * 1.08), jednostka: "mb" }] },
      { id: "blacha", nazwa: "Krycie: Blachodachówka / Blacha", jedn: "m²", stawka: 55, domyslne: true, ilosc: (w, s) => Number((w.rzut / Math.cos((s.kat * Math.PI) / 180)).toFixed(2)), mat: (w, s, p) => [{ nazwa: "Blachodachówka / Blacha (+odpad)", ilosc: Number((p * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Wkręty farmerskie (op. 250 szt.)", ilosc: Math.ceil((p * 8) / 250), jednostka: "op." }] },
      { id: "dachowka", nazwa: "Krycie: Dachówka ceramiczna/betonowa", jedn: "m²", stawka: 68, domyslne: false, ilosc: (w, s) => Number((w.rzut / Math.cos((s.kat * Math.PI) / 180)).toFixed(2)), mat: (w, s, p) => [{ nazwa: "Dachówka połaciowa (+odpad)", ilosc: Number((p * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Spinki / klamry (op. 100 szt.)", ilosc: Math.ceil((p * 4) / 100), jednostka: "op." }] },
      { id: "obrobki", nazwa: "Obróbki, gąsiory, kosze i szczyty", jedn: "mb", stawka: 35, domyslne: true, ilosc: (w) => w.okapy + w.kalenice + w.kosze + w.szczyty, mat: (w) => [{ nazwa: "Gąsiory dachowe + taśma kalenicowa", ilosc: Math.ceil((w.kalenice * 1.1) / 2), jednostka: "szt." }, { nazwa: "Obróbki blacharskie (pasy 2 mb)", ilosc: Math.ceil(((w.okapy + w.kosze + w.szczyty) * 1.1) / 2), jednostka: "szt." }] },
      { id: "rynny", nazwa: "Montaż orynnowania i rur spustowych", jedn: "mb", stawka: 45, domyslne: true, ilosc: (w) => w.okapy, mat: (w) => [{ nazwa: "Rynny + rury spustowe + złączki", ilosc: Math.ceil(w.okapy * 1.25), jednostka: "mb" }, { nazwa: "Haki rynnowe (co 60 cm)", ilosc: Math.ceil(w.okapy / 0.6), jednostka: "szt." }] },
      { id: "kominy", nazwa: "Obróbka kominów na dachu", jedn: "szt.", stawka: 450, domyslne: true, ilosc: (w) => w.kominy, mat: (w) => [{ nazwa: "Taśma kominowa + listwy dociskowe", ilosc: w.kominy, jednostka: "kpl." }] },
      { id: "okna", nazwa: "Montaż okien dachowych / wyłazów", jedn: "szt.", stawka: 400, domyslne: true, ilosc: (w) => w.okna, mat: (w) => [{ nazwa: "Kołnierze uszczelniające do okien", ilosc: w.okna, jednostka: "szt." }] },
    ],
  },
  "elewacje": {
    tytul: "Elewacje",
    podtytul: "Styropian, wełna, glify, lamele, tynk",
    wymiary: [
      { id: "sciany", label: "Pow. ścian brutto (m²)", val: 180 },
      { id: "okna", label: "Pow. okien i drzwi (m²)", val: 28 },
      { id: "glify", label: "Obwód glifów okiennych (mb)", val: 68 },
      { id: "narozniki", label: "Narożniki zewnętrzne (mb)", val: 28 },
      { id: "start", label: "Listwa startowa / Obwód (mb)", val: 44 },
      { id: "cokol", label: "Cokół XPS (m²)", val: 18 },
      { id: "lamele", label: "Okładzina drewnopodobna / lamele (m²)", val: 0 },
      { id: "bonie", label: "Bonie elewacyjne (mb)", val: 0 },
      { id: "parapety", label: "Parapety zewnętrzne (mb)", val: 16 },
      { id: "podbitka", label: "Podbitka dachowa (mb)", val: 0 },
    ],
    suwaki: [
      { id: "styro", label: "Grubość izolacji", min: 10, max: 30, step: 2, val: 20, unit: " cm" },
      { id: "kolki", label: "Kołkowanie", min: 4, max: 10, step: 1, val: 6, unit: " szt./m²" },
      { id: "odpad", label: "Zapas na odpad", min: 5, max: 15, step: 1, val: 8, unit: "%" },
    ],
    pozycje: [
      { id: "styroKomplet", nazwa: "Ocieplenie komplet: Styropian + siatka + tynk", jedn: "m²", stawka: 135, domyslne: true, ilosc: (w) => Math.max(0, w.sciany - w.okna), mat: (w, s, p) => [{ nazwa: "Styropian fasadowy " + s.styro + " cm (paczka 0,3 m³)", ilosc: Math.ceil((p * (s.styro / 100) * (1 + s.odpad / 100)) / 0.3), jednostka: "paczka" }, { nazwa: "Zaprawa klejowa do styro i siatki (worek 25 kg)", ilosc: Math.ceil((p * 9 * 1.05) / 25), jednostka: "worek" }, { nazwa: "Siatka elewacyjna (rolka 50 m² -> 45 m²)", ilosc: Math.ceil(p / 45), jednostka: "rolka" }, { nazwa: "Kołki elewacyjne (+5%)", ilosc: Math.ceil(p * s.kolki * 1.05), jednostka: "szt." }, { nazwa: "Grunt kwarcowy (wiadro 15 kg)", ilosc: Math.max(1, Math.ceil((p * 0.3) / 15)), jednostka: "wiadro" }, { nazwa: "Tynk elewacyjny 1,5 mm (wiadro 25 kg)", ilosc: Math.ceil((p * 2.5 * 1.05) / 25), jednostka: "wiadro" }] },
      { id: "welnaKomplet", nazwa: "Ocieplenie komplet: Wełna mineralna + tynk", jedn: "m²", stawka: 155, domyslne: false, ilosc: (w) => Math.max(0, w.sciany - w.okna), mat: (w, s, p) => [{ nazwa: "Wełna mineralna elewacyjna " + s.styro + " cm", ilosc: Number((p * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Klej do wełny (worek 25 kg - ~11 kg/m²)", ilosc: Math.ceil((p * 11 * 1.05) / 25), jednostka: "worek" }, { nazwa: "Kołki z trzpieniem stalowym (+5%)", ilosc: Math.ceil(p * s.kolki * 1.05), jednostka: "szt." }, { nazwa: "Siatka + grunt + tynk silikonowy (wiadra 25 kg)", ilosc: Math.ceil((p * 2.5 * 1.05) / 25), jednostka: "wiadro" }] },
      { id: "glify", nazwa: "Obróbka glifów okiennych i drzwiowych", jedn: "mb", stawka: 35, domyslne: true, ilosc: (w) => w.glify, mat: (w) => [{ nazwa: "Listwa przyokienna APU (odcinki 2,4 mb)", ilosc: Math.ceil((w.glify * 1.05) / 2.4), jednostka: "szt." }, { nazwa: "Narożnik z siatką na glify i naroża (2,5 mb)", ilosc: Math.ceil(((w.glify + w.narozniki) * 1.08) / 2.5), jednostka: "szt." }, { nazwa: "Listwa startowa cokołowa (2,5 mb)", ilosc: Math.ceil((w.start * 1.05) / 2.5), jednostka: "szt." }] },
      { id: "cokol", nazwa: "Ocieplenie cokołu XPS + tynk mozaikowy", jedn: "m²", stawka: 145, domyslne: true, ilosc: (w) => w.cokol, mat: (w) => [{ nazwa: "Styrodur XPS na cokół (paczka 0,3 m³)", ilosc: Math.ceil((w.cokol * 0.15 * 1.08) / 0.3), jednostka: "paczka" }, { nazwa: "Tynk mozaikowy na cokół (wiadro 25 kg)", ilosc: Math.ceil((w.cokol * 4 * 1.05) / 25), jednostka: "wiadro" }] },
      { id: "lamele", nazwa: "Montaż okładziny drewnopodobnej / lameli", jedn: "m²", stawka: 160, domyslne: false, ilosc: (w) => w.lamele, mat: (w) => [{ nazwa: "Okładzina drewnopodobna / lamele (+10%)", ilosc: Number((w.lamele * 1.1).toFixed(2)), jednostka: "m²" }, { nazwa: "Klej systemowy do deski (wiadro 15 kg)", ilosc: Math.max(1, Math.ceil((w.lamele * 3.5) / 15)), jednostka: "wiadro" }] },
      { id: "bonie", nazwa: "Wykonanie boni elewacyjnych", jedn: "mb", stawka: 25, domyslne: false, ilosc: (w) => w.bonie, mat: (w) => [{ nazwa: "Listwa boniowa (odcinki 2 mb)", ilosc: Math.ceil((w.bonie * 1.08) / 2), jednostka: "szt." }] },
      { id: "parapety", nazwa: "Montaż parapetów zewnętrznych", jedn: "mb", stawka: 45, domyslne: true, ilosc: (w) => w.parapety, mat: (w) => [{ nazwa: "Parapety zewnętrzne z zaślepkami", ilosc: w.parapety, jednostka: "mb" }] },
      { id: "podbitka", nazwa: "Montaż podbitki dachowej", jedn: "mb", stawka: 65, domyslne: false, ilosc: (w) => w.podbitka, mat: (w) => [{ nazwa: "Podbitka dachowa + listwy (+10%)", ilosc: Number((w.podbitka * 1.1).toFixed(2)), jednostka: "mb" }] },
    ],
  },

  "wykonczenia": {
    tytul: "Wykończenia",
    podtytul: "G-K, gładzie, malowanie, płytki, podłogi",
    wymiary: [
      { id: "gkSufit", label: "Sufity podwieszane G-K (m²)", val: 45 },
      { id: "gkSciana", label: "Ścianki działowe G-K (m²)", val: 20 },
      { id: "gladzie", label: "Gładzie szpachlowe 2x (m²)", val: 160 },
      { id: "malowanie", label: "Malowanie z gruntem (m²)", val: 205 },
      { id: "plytki", label: "Układanie płytek (m²)", val: 35 },
      { id: "panele", label: "Panele podłogowe (m²)", val: 65 },
      { id: "listwy", label: "Listwy przypodłogowe (mb)", val: 58 },
      { id: "narozniki", label: "Narożniki aluminiowe (mb)", val: 24 },
    ],
    suwaki: [
      { id: "odpad", label: "Odpad na płytki i panele", min: 8, max: 25, step: 1, val: 12, unit: "%" },
    ],
    pozycje: [
      { id: "gkSufit", nazwa: "Sufity podwieszane G-K na stelażu", jedn: "m²", stawka: 95, domyslne: true, ilosc: (w) => w.gkSufit, mat: (w) => [{ nazwa: "Płyta G-K 12,5 mm (3,12 m²)", ilosc: Math.ceil((w.gkSufit * 1.1) / 3.12), jednostka: "szt." }, { nazwa: "Profile CD/UD (3 mb) + wieszaki ES", ilosc: Math.ceil((w.gkSufit * 2.8) / 3), jednostka: "szt." }, { nazwa: "Wkręty G-K + taśma + masa szpachlowa", ilosc: 1, jednostka: "kpl." }] },
      { id: "gkSciana", nazwa: "Ścianki działowe G-K (obustronne)", jedn: "m²", stawka: 110, domyslne: true, ilosc: (w) => w.gkSciana, mat: (w) => [{ nazwa: "Płyta G-K 12,5 mm (x2 strony)", ilosc: Math.ceil((w.gkSciana * 2.2) / 3.12), jednostka: "szt." }, { nazwa: "Profile CW/UW (3 mb)", ilosc: Math.ceil((w.gkSciana * 3.2) / 3), jednostka: "szt." }] },
      { id: "gladzie", nazwa: "Gładzie szpachlowe 2x + szlifowanie", jedn: "m²", stawka: 35, domyslne: true, ilosc: (w) => w.gladzie, mat: (w) => [{ nazwa: "Gładź szpachlowa (wiadro/worek 20 kg)", ilosc: Math.ceil((w.gladzie * 1.6 * 1.05) / 20), jednostka: "op." }, { nazwa: "Narożnik aluminiowy (2,5 mb)", ilosc: Math.ceil((w.narozniki * 1.08) / 2.5), jednostka: "szt." }] },
      { id: "malowanie", nazwa: "Gruntowanie + malowanie 2 warstwy", jedn: "m²", stawka: 18, domyslne: true, ilosc: (w) => w.malowanie, mat: (w) => [{ nazwa: "Grunt głęboko penetrujący (bańka 10 l)", ilosc: Math.max(1, Math.ceil((w.malowanie * 0.15) / 10)), jednostka: "bańka" }, { nazwa: "Farba ścienna/sufitowa (wiadro 10 l)", ilosc: Math.ceil(((w.malowanie / 6) * 1.1) / 10), jednostka: "wiadro" }] },
      { id: "plytki", nazwa: "Układanie płytek + fugowanie", jedn: "m²", stawka: 130, domyslne: true, ilosc: (w) => w.plytki, mat: (w, s) => [{ nazwa: "Płytki ceramiczne / gres (+odpad)", ilosc: Number((w.plytki * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Klej elastyczny (worek 25 kg)", ilosc: Math.ceil((w.plytki * 5 * 1.05) / 25), jednostka: "worek" }, { nazwa: "Fuga elastyczna (5 kg) + silikony", ilosc: Math.max(1, Math.ceil((w.plytki * 0.4) / 5)), jednostka: "op." }] },
      { id: "panele", nazwa: "Układanie paneli + podkład", jedn: "m²", stawka: 35, domyslne: true, ilosc: (w) => w.panele, mat: (w, s) => [{ nazwa: "Panele podłogowe (+odpad)", ilosc: Number((w.panele * (1 + s.odpad / 100)).toFixed(2)), jednostka: "m²" }, { nazwa: "Podkład pod panele + folia (+8%)", ilosc: Number((w.panele * 1.08).toFixed(2)), jednostka: "m²" }] },
      { id: "listwy", nazwa: "Montaż listew przypodłogowych", jedn: "mb", stawka: 15, domyslne: true, ilosc: (w) => w.listwy, mat: (w) => [{ nazwa: "Listwy przypodłogowe (odcinki 2,5 mb)", ilosc: Math.ceil((w.listwy * 1.1) / 2.5), jednostka: "szt." }] },
    ],
  },

  "budowa": {
    tytul: "Budowa Domu",
    podtytul: "Fundamenty, ściany, nadproża, strop",
    wymiary: [
      { id: "lawy", label: "Długość ław fundamentowych (mb)", val: 58 },
      { id: "fund", label: "Ściany fundamentowe (m²)", val: 64 },
      { id: "nosne", label: "Ściany nośne brutto (m²)", val: 165 },
      { id: "otwory", label: "Otwory okienne/drzwiowe (m²)", val: 28 },
      { id: "nadproza", label: "Liczba nadproży (szt. otworów)", val: 14 },
      { id: "dzialowe", label: "Ściany działowe netto (m²)", val: 55 },
      { id: "strop", label: "Powierzchnia stropu (m²)", val: 125 },
      { id: "kominy", label: "Kominy systemowe (mb)", val: 16 },
    ],
    suwaki: [
      { id: "stropCm", label: "Grubość płyty stropowej", min: 12, max: 24, step: 2, val: 16, unit: " cm" },
      { id: "odpad", label: "Zapas na docinki bloczków", min: 3, max: 12, step: 1, val: 6, unit: "%" },
    ],
    pozycje: [
      { id: "lawy", nazwa: "Wykonanie ław fundamentowych ze zbrojeniem", jedn: "mb", stawka: 120, domyslne: true, ilosc: (w) => w.lawy, mat: (w) => [{ nazwa: "Beton towarowy B20/B25 na ławy (+5%)", ilosc: Number((w.lawy * 0.24 * 1.05).toFixed(2)), jednostka: "m³" }, { nazwa: "Stal zbrojeniowa fi 12 + strzemiona", ilosc: Math.ceil(w.lawy * 8.5), jednostka: "kg" }] },
      { id: "fund", nazwa: "Murowanie ścian fundamentowych + izolacja", jedn: "m²", stawka: 85, domyslne: true, ilosc: (w) => w.fund, mat: (w, s) => [{ nazwa: "Bloczki fundamentowe M6 (13,5 szt./m²)", ilosc: Math.ceil(w.fund * 13.5 * (1 + s.odpad / 100)), jednostka: "szt." }, { nazwa: "Zaprawa cementowa (worek 25 kg)", ilosc: Math.ceil(w.fund), jednostka: "worek" }, { nazwa: "Papa fundamentowa (rolka 10 mb) + Dysperbit", ilosc: Math.ceil((w.lawy * 1.15) / 10), jednostka: "rolka" }, { nazwa: "Styrodur XPS 10 cm na fundament (paczka 0,3 m³)", ilosc: Math.ceil((w.fund * 0.1 * 1.08) / 0.3), jednostka: "paczka" }] },
      { id: "nosne", nazwa: "Murowanie ścian nośnych + montaż nadproży", jedn: "m²", stawka: 75, domyslne: true, ilosc: (w) => Math.max(0, w.nosne - w.otwory), mat: (w, s, p) => [{ nazwa: "Pustak ceramiczny / gazobeton 24 cm (8,5 szt./m²)", ilosc: Math.ceil(p * 8.5 * (1 + s.odpad / 100)), jednostka: "szt." }, { nazwa: "Zaprawa murarska / klej (worek 25 kg)", ilosc: Math.ceil((p * 5.5) / 25), jednostka: "worek" }, { nazwa: "Nadproża strunobetonowe / L19 (szt.)", ilosc: w.nadproza * 2, jednostka: "szt." }] },
      { id: "dzialowe", nazwa: "Murowanie ścian działowych", jedn: "m²", stawka: 60, domyslne: true, ilosc: (w) => w.dzialowe, mat: (w, s) => [{ nazwa: "Bloczek działowy 11,5-12 cm (8,5 szt./m²)", ilosc: Math.ceil(w.dzialowe * 8.5 * (1 + s.odpad / 100)), jednostka: "szt." }, { nazwa: "Zaprawa klejowa (worek 25 kg)", ilosc: Math.ceil((w.dzialowe * 4.5) / 25), jednostka: "worek" }] },
      { id: "strop", nazwa: "Wykonanie stropu żelbetowego z wieńcem", jedn: "m²", stawka: 135, domyslne: true, ilosc: (w) => w.strop, mat: (w, s) => [{ nazwa: "Beton towarowy B25 na strop i wieniec (+5%)", ilosc: Number(((w.strop * (s.stropCm / 100) + w.lawy * 0.06) * 1.05).toFixed(2)), jednostka: "m³" }, { nazwa: "Stal zbrojeniowa na strop i wieniec (~14 kg/m²)", ilosc: Math.ceil(w.strop * 14), jednostka: "kg" }] },
      { id: "kominy", nazwa: "Montaż kominów systemowych", jedn: "mb", stawka: 180, domyslne: true, ilosc: (w) => w.kominy, mat: (w) => [{ nazwa: "Komin systemowy ceramiczny komplet", ilosc: w.kominy, jednostka: "mb" }] },
    ],
  },
};

Object.keys(BAZA_DZIALOW).forEach((dzialId) => {
  const cfg = BAZA_DZIALOW[dzialId];
  window.MajsterModuly[dzialId] = {
    tytul: cfg.tytul,
    podtytul: cfg.podtytul,

    renderujFormularz(zapisanyCennik) {
      const polaHtml = cfg.wymiary.map((w) => `<div><label>${w.label}</label><input id="u-w-${dzialId}-${w.id}" type="number" step="0.01" value="${w.val}" oninput="przeliczAktywnyModul()"></div>`).join("");
      const suwakiHtml = cfg.suwaki.map((s) => `<div><div class="flex justify-between"><span>${s.label}:</span><strong id="u-stxt-${dzialId}-${s.id}" style="color:#b4f02e;">${s.val}${s.unit}</strong></div><input id="u-s-${dzialId}-${s.id}" type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}" oninput="document.getElementById('u-stxt-${dzialId}-${s.id}').textContent=this.value+'${s.unit}'; przeliczAktywnyModul()"></div>`).join("");
      const ptaszkiHtml = cfg.pozycje.map((p) => `<label class="flex items-center gap-2"><input id="u-chk-${dzialId}-${p.id}" type="checkbox" ${p.domyslne ? "checked" : ""} onchange="przeliczAktywnyModul()"> ${p.nazwa}</label>`).join("");
      const cennikHtml = cfg.pozycje.map((p) => {
        const klucz = dzialId + "_" + p.id;
        const val = zapisanyCennik[klucz] ?? p.stawka;
        return `<div class="pole-wiersz"><span>${p.nazwa} (zł/${p.jedn})</span><input id="u-c-${dzialId}-${p.id}" type="number" value="${val}" oninput="przeliczAktywnyModul()" class="w-24"></div>`;
      }).join("");

      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section class="space-y-4">
            <h2>1. Wymiary i zakres prac (${cfg.tytul})</h2>
            <div class="grid grid-cols-2 text-sm">${polaHtml}</div>
            <div class="space-y-3" style="border-top:1px solid #22262c; padding-top:12px;">${suwakiHtml}</div>
            <div class="space-y-2 text-sm" style="border-top:1px solid #22262c; padding-top:12px;">
              <div style="color:#b4f02e; font-weight:700; font-size:12px;">ZAZNACZ POZYCJE DO WYCENY (PTASZKI):</div>
              ${ptaszkiHtml}
            </div>
          </section>
          <section class="space-y-2 text-sm">
            <h2>2. Twój cennik robocizny (zł)</h2>
            ${cennikHtml}
          </section>
        </div>
      `;
    },

    pobierzAktualnyCennik() {
      const wynik = {};
      cfg.pozycje.forEach((p) => {
        const el = document.getElementById("u-c-" + dzialId + "-" + p.id);
        if (el) wynik[dzialId + "_" + p.id] = Number(el.value) || 0;
      });
      return wynik;
    },

    oblicz() {
      const w = {};
      cfg.wymiary.forEach((item) => {
        w[item.id] = Number(document.getElementById("u-w-" + dzialId + "-" + item.id)?.value) || 0;
      });
      const s = {};
      cfg.suwaki.forEach((item) => {
        s[item.id] = Number(document.getElementById("u-s-" + dzialId + "-" + item.id)?.value) || 0;
      });

      const pozycjeRobocizny = [];
      const materialy = [];

      cfg.pozycje.forEach((p) => {
        const aktywny = document.getElementById("u-chk-" + dzialId + "-" + p.id)?.checked;
        if (!aktywny) return;

        const ilosc = Number((p.ilosc(w, s) || 0).toFixed(2));
        if (ilosc <= 0) return;

        const stawka = Number(document.getElementById("u-c-" + dzialId + "-" + p.id)?.value) || 0;
        pozycjeRobocizny.push({
          nazwa: p.nazwa,
          ilosc: ilosc,
          jednostka: p.jedn,
          stawka: stawka,
          wartosc: Number((ilosc * stawka).toFixed(2)),
        });

        const matPozycji = p.mat(w, s, ilosc) || [];
        matPozycji.forEach((m) => {
          if (m.ilosc > 0) materialy.push(m);
        });
      });

      return {
        opisObiektu: cfg.tytul + " — wycena robocizny i materiałów",
        pozycjeRobocizny: pozycjeRobocizny,
        materialy: materialy,
      };
    },
  };
});
