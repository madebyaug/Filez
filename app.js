import express from "express";
import filesRouter from "./api/files.js";
import foldersRouter from "./api/folders.js";

const app = express();
export default app;

// Body-Parsing Middleware
app.use(express.json());

// Index
app.get("/", (req, res) => {
  res.send("Filez!");
});

// Routes
app.use("/folders", foldersRouter);
app.use("/files", filesRouter);
