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

        const payload = JSON.stringify({
                    model: "gpt-4o",

          response_format: { type: "json_object" },
          messages: [
            {
              role: "user",
              content: [
                {
                                    text: "Jestes precyzyjnym kosztorysantem budowlanym. Przeanalizuj rzut techniczny i rozroznij poszczegolne rodzaje wymiarow:\n1. JEDNOSTKI: Liczby calkowite (np. 1265, 804, 540) to CENTYMETRY -> podziel je przez 100, aby uzyskac METRY (np. 12.65). Liczby z kropka/przecinkiem (np. 8.04) to METRY.\n2. ROZROZNIANIE WYMIAROW:\n- dlugosc i szerokosc: zewnetrzne wymiary obrysu obiektu w metrach.\n- powierzchniaRzutu: realna powierzchnia w m2 (jesli ksztalt jest nieregularny, odejmij wciecia/tarasy).\n- attykaMb (dla dachu plaskiego): calkowity obwod zewnetrzny murkow ogniowych po wszystkich zalamaniach w metrach.\n- scianaMb: wpisz 0 dla dachu wolnostojacego (tylko przy malym tarasie przylegajacym jednym bokiem wpisz dlugosc sciany).\n- okapyMb (dla dachu skosnego): laczna dlugosc krawedzi z rynnami w metrach.\n- kaleniceMb: laczna dlugosc grzbietow i kalenic w metrach.\n- liczbaKominow: policz wszystkie kominy, kominki wentylacyjne (np. K1, K2) i wylazy dachowe (np. EI30) oraz wpisz ich laczna powierzchnie w powKominow (np. 1.2).\n- leje: policz wpusty dachowe/attykowe (WA) i rzygacze (RP).\nZwroc wylacznie obiekt JSON: {\"typDachu\": \"dach-plaski\"|\"dach-skosny\", \"dlugosc\": number|null, \"szerokosc\": number|null, \"powierzchniaRzutu\": number|null, \"attykaMb\": number|null, \"scianaMb\": number, \"liczbaKominow\": number, \"powKominow\": number, \"leje\": number, \"katNachylenia\": number|null, \"okapyMb\": number|null, \"kaleniceMb\": number|null, \"koszeMb\": number|null}."

                                                      text: "Jestes precyzyjnym kosztorysantem budowlanym. Przeanalizuj rzut techniczny i rozroznij poszczegolne rodzaje wymiarow:\n1. JEDNOSTKI: Liczby calkowite (np. 1265, 804, 540) to CENTYMETRY -> podziel je przez 100, aby uzyskac METRY (np. 12.65). Liczby z kropka/przecinkiem (np. 8.04) to METRY.\n2. ROZROZNIANIE WYMIAROW:\n- dlugosc i szerokosc: zewnetrzne wymiary obrysu obiektu w metrach.\n- powierzchniaRzutu: realna powierzchnia w m2 (jesli ksztalt jest nieregularny, odejmij wciecia/tarasy).\n- attykaMb (dla dachu plaskiego): calkowity obwod zewnetrzny murkow ogniowych po wszystkich zalamaniach w metrach.\n- okapyMb (dla dachu skosnego): laczna dlugosc krawedzi z rynnami w metrach.\n- kaleniceMb: laczna dlugosc grzbietow i kalenic w metrach.\n- liczbaKominow: policz tylko kominy i wylazy dachowe (prostokaty z krzyzykiem).\n- leje: policz wpusty dachowe/attykowe (WA) i rzygacze (RP).\nZwroc wylacznie obiekt JSON: {\"typDachu\": \"dach-plaski\"|\"dach-skosny\", \"dlugosc\": number|null, \"szerokosc\": number|null, \"powierzchniaRzutu\": number|null, \"attykaMb\": number|null, \"scianaMb\": number, \"liczbaKominow\": number, \"powKominow\": number, \"leje\": number, \"katNachylenia\": number|null, \"okapyMb\": number|null, \"kaleniceMb\": number|null, \"koszeMb\": number|null}."


                },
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
