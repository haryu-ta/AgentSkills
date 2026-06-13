import express from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get("/", (_req, res) => {
  res.json({ message: "TypeScript + Express server is running" });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
