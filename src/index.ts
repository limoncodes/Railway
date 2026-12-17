import express, { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME || "Realway";

app.get("/", (_req: Request, res: Response) => {
  res.send(`Hello ${appName}`);
});

app.listen(port, () => {
  console.log(`Hello ${appName} - server is running on http://localhost:${port}`);
});
