import express from "express";
import { WebSocketServer } from "ws";
import { pub, sub } from "./redis.js";

const app = express();
app.use(express.json());

const server = app.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000")
);

const wss = new WebSocketServer({ server });

const clients = new Set();

wss.on("connection", ws => {
  clients.add(ws);

  ws.on("close", () => clients.delete(ws));
});

sub.subscribe("notifications");

sub.on("message", (_, message) => {
  for (const client of clients) {
    client.send(message);
  }
});

app.post("/notify", async (req, res) => {
  const notification = {
    message: req.body.message,
    time: new Date().toISOString()
  };

  await pub.publish("notifications", JSON.stringify(notification));
  res.json({ success: true });
});
