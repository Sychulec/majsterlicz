const http = require("http");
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

                const aiRes = await fetch("https://api." + "https://openai.com", {

          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: "Przeanalizuj ten rzut budowlany (taras, dach plaski lub dach skosny). Zwroc wylacznie poprawny obiekt JSON z liczbami (jesli czegos nie widac, wpisz null): {\"dlugosc\": number|null, \"szerokosc\": number|null, \"powierzchniaRzutu\": number|null, \"attykaMb\": number|null, \"scianaMb\": number|null, \"leje\": number|null, \"katNachylenia\": number|null, \"okapyMb\": number|null, \"kaleniceMb\": number|null, \"koszeMb\": number|null}.",
                  },
                  { type: "image_url", image_url: { url: obraz } },
                ],
              },
            ],
          }),
        });

        const aiData = await aiRes.json();
        if (!aiRes.ok) {
          res.writeHead(500, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: aiData.error?.message || "Blad OpenAI API" }));
        }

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
