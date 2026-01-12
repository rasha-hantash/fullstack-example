import express from "express";

import { apiRouter } from "./routes";

const app = express();
const port = 5000;

app.get("/", (req , res) => {
  res.send("Hello World!");
});

app.use("/api", apiRouter)

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
});