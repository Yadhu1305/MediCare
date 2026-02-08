import jsonServer from "json-server";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "hospital.json"));
const middlewares = jsonServer.defaults({
  static: "./public",
});

server.use(middlewares);
server.use(jsonServer.bodyParser);

// ✅ Custom route (single hospital endpoint)
server.get("/hospital", (req, res) => {
  const db = router.db;
  const hospital = db.value();
  res.json(hospital);
});

// ❌ Disable automatic id injection on arrays
server.use((req, res, next) => {
  if (req.method === "POST") {
    return res.status(403).json({ error: "Read-only API" });
  }
  next();
});

server.use(router);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ JSON Server running at http://localhost:${PORT}`);
  console.log(`📄 Hospital data: http://localhost:${PORT}/hospital`);
});
