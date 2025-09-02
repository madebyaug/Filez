import express from "express";
import { getFolders, getFolder, createFile } from "#db/queries/query";

const router = express.Router();
export default router;

//* `GET /folder`
router.get("/", async (req, res) => {
  const folders = await getFolders();
  res.json(folders);
});

//* `GET /folder/:id`
router.get("/:id", async (req, res, next) => {
  const id = Number(req.params.id);
  if (id < 0) {
    return res.status(400).json({ error: "Data Input Error" });
  }
  const result = await getFolder(id);
  // - Sends 404 if folder does not exist
  if (!result) {
    return res.status(404).json({ error: "Data Not Found" });
  }
  // Gets folder with specified "id"
  return res.json(result);
});

//* `POST /folder/:id/files`
router.post("/:id/files", async (req, res, next) => {
  try {
    const { name, size } = req.body || {};
    const id = Number(req.params.id);

    // Sends 400 if request body or params are missing
    if (!name || !size) {
      return res.status(400).json({ error: "Data Input Error" });
    }

    if (!id < 0) {
      return res.status(404).json({ error: "Folder Not Found" });
    }

    // Creates a new file related to the specified folder
    const result = await createFile({ name, size, folder_id: id });
    if (!result) {
      return res.status(404).json({ error: "Data Not Found" });
    }
    // Sends it back with status 201
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});
