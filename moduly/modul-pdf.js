window.MajsterPDF = {
  pl(tekst) {
    return String(tekst)
      .replace(/ą/g, "a").replace(/ć/g, "c").replace(/ę/g, "e")
      .replace(/ł/g, "l").replace(/ń/g, "n").replace(/ó/g, "o")
      .replace(/ś/g, "s").replace(/ź/g, "z").replace(/ż/g, "z")
      .replace(/Ą/g, "A").replace(/Ć/g, "C").replace(/Ę/g, "E")
      .replace(/Ł/g, "L").replace(/Ń/g, "N").replace(/Ó/g, "O")
      .replace(/Ś/g, "S").replace(/Ź/g, "Z").replace(/Ż/g, "Z")
      .replace(/m²/g, "m2").replace(/m³/g, "m3");
  },

  generujOferteKlienta(dane) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const firma = document.getElementById("firma-nazwa").value || "Firma Budowlana";
    const tel = document.getElementById("firma-tel").value || "-";
    const klient = document.getElementById("klient-nazwa").value || "Inwestor";
    const dataDzis = new Date().toLocaleDateString("pl-PL");

    doc.setFontSize(18);
    doc.text(this.pl("OFERTA KOSZTORYSOWA - MAJSTERLICZ"), 14, 20);

    doc.setFontSize(10);
    doc.text(this.pl(`Wykonawca: ${firma} | Tel: ${tel}`), 14, 28);
    doc.text(this.pl(`Inwestor / Budowa: ${klient} | Data: ${dataDzis}`), 14, 34);
    doc.text(this.pl(`Obmiar: ${dane.opisObiektu}`), 14, 40);

    doc.autoTable({
      startY: 48,
      head: [[this.pl("Zakres prac"), this.pl("Ilosc"), this.pl("Stawka"), this.pl("Wartosc netto")]],
      body: dane.pozycjeRobocizny.map((p) => [
        this.pl(p.nazwa),
        this.pl(`${p.ilosc} ${p.jednostka}`),
        `${p.stawka.toFixed(2)} zl`,
        `${p.wartosc.toFixed(2)} zl`,
      ]),
      foot: [[this.pl("RAZEM ROBOCIZNA NETTO:"), "", "", `${dane.sumaRobocizna.toFixed(2)} zl`]],
    });

    let y = doc.lastAutoTable.finalY + 12;
    if (dane.trybZMaterialem && dane.kwotaMaterialuHurtownia > 0) {
      doc.setFontSize(11);
      doc.text(
        this.pl(`Material budowlany (wg wyceny hurtowni): ${dane.kwotaMaterialuHurtownia.toFixed(2)} zl netto`),
        14,
        y
      );
      y += 10;
    }

    doc.setFontSize(13);
    doc.text(this.pl(`DO ZAPLATY RAZEM (NETTO): ${dane.sumaCalkowita.toFixed(2)} zl`), 14, y);
    doc.setFontSize(10);
    doc.text(
      this.pl(`Z podatkiem VAT 8% (mieszkaniowka): ${(dane.sumaCalkowita * 1.08).toFixed(2)} zl brutto`),
      14,
      y + 7
    );

    doc.save(`Oferta_${this.pl(klient)}.pdf`);
  },

  generujListeHurtownia(dane) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const klient = document.getElementById("klient-nazwa").value || "Budowa";

    doc.setFontSize(16);
    doc.text(this.pl("ZAPOTRZEBOWANIE MATERIALOWE NA HURTOWNIE"), 14, 20);
    doc.setFontSize(10);
    doc.text(this.pl(`Inwestycja: ${klient}`), 14, 28);
    doc.text(this.pl(`Obmiar: ${dane.opisObiektu}`), 14, 34);

    doc.autoTable({
      startY: 42,
      head: [[this.pl("Lp."), this.pl("Material"), this.pl("Ilosc z zapasem"), this.pl("Jednostka")]],
      body: dane.materialy.map((m, i) => [i + 1, this.pl(m.nazwa), m.ilosc, this.pl(m.jednostka)]),
    });

    doc.save(`Materialy_${this.pl(klient)}.pdf`);
  },
};
