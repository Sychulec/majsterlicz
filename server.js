const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

function zapytajOpenAI(apiKey, payloadString) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api." + "openai.com",
        path: "/v1/chat/completions",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + apiKey,
          "Content-Length": Buffer.byteLength(payloadString),
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (d) => chunks.push(d));
        res.on("end", () => {
          const body = Buffer.concat(chunks).toString("utf8");
          try {
            const json = JSON.parse(body);
            if (res.statusCode >= 400) {
              reject(new Error(json.error?.message || "Blad OpenAI (" + res.statusCode + ")"));
            } else {
              resolve(json);
            }
          } catch (e) {
            reject(new Error("Nieprawidlowa odpowiedz z OpenAI"));
          }
        });
      }
    );
    req.on("error", (err) => reject(err));
    req.write(payloadString);
    req.end();
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/odczytaj-rzut") {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", async () => {
      try {
        const rawBody = Buffer.concat(chunks).toString("utf8");
        const { obraz } = JSON.parse(rawBody);
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
          res.writeHead(500, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Brak klucza OPENAI_API_KEY na Railway" }));
        }

                const promptText =
          "Jestes precyzyjnym kosztorysantem budowlanym. Przeanalizuj rzut lub projekt techniczny. " +
          "1. JEDNOSTKI: Liczby calkowite (np. 1265, 804, 540) to CENTYMETRY -> podziel przez 100, aby uzyskac METRY (np. 12.65). Liczby z kropka/przecinkiem (np. 12.00, 3.00) to METRY. " +
          "2. ROZPOZNAJ DZIAL ('modul'): 'dach-plaski', 'dach-skosny', 'elewacje', 'wykonczenia' lub 'budowa'. " +
          "3. DLA DACHOW: podaj dlugosc, szerokosc, powierzchniaRzutu (m2), attykaMb, scianaMb (0 dla wolnostojacego), liczbaKominow, powKominow, leje, katNachylenia, okapyMb, kaleniceMb, koszeMb. " +
                    "4. DLA ELEWACJI: ZAWSZE wylicz liczby (nie zwracaj null): scianyM2 = (obwod * (wysokosc_sciany - wysokosc_cokolu)) + pole_trojkatow_szczytow, oknaM2 (zsumuj powierzchnie wszystkich okien i drzwi ze wszystkich 4 widokow elewacji), glifyMb (zsumuj obwody wszystkich okien i drzwi), naroznikiMb (4 * wysokosc_sciany), startMb (obwod budynku), cokolM2 (obwod * wysokosc_cokolu), parapetyMb (suma szerokosci wszystkich okien), gruboscStyroCm (odczytaj z tabelki opisu np. 20). " +

          "5. DLA WYKONCZEN / BUDOWY: podaj powierzchniaPokojuM2, obwodPokojuMb, lawyMb. " +
          'Zwroc wylacznie JSON: {"modul": "dach-plaski"|"dach-skosny"|"elewacje"|"wykonczenia"|"budowa", "dlugosc": number|null, "szerokosc": number|null, "powierzchniaRzutu": number|null, "attykaMb": number|null, "scianaMb": number, "liczbaKominow": number, "powKominow": number, "leje": number, "katNachylenia": number|null, "okapyMb": number|null, "kaleniceMb": number|null, "koszeMb": number|null, "scianyM2": number|null, "oknaM2": number|null, "glifyMb": number|null, "naroznikiMb": number|null, "startMb": number|null, "cokolM2": number|null, "parapetyMb": number|null, "gruboscStyroCm": number|null, "powierzchniaPokojuM2": number|null, "obwodPokojuMb": number|null, "lawyMb": number|null}.';


        const payload = JSON.stringify({
          model: "gpt-4o",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "user",
              content: [
                { type: "text", text: promptText },
                { type: "image_url", image_url: { url: obraz } },
              ],
            },
          ],
        });

        const aiData = await zapytajOpenAI(apiKey, payload);
        const tekstOdpowiedzi = aiData.choices[0].message.content;
        const wynik = JSON.parse(tekstOdpowiedzi);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(wynik));
      } catch (e) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  let filePath = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath);

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Nie znaleziono pliku");
    }
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => console.log("MajsterLicz dziala na porcie " + PORT));
