import express from "express";
import Note from "../modelsnote.js";

const router = express.Router();

// Get all notes
router.get("/", async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

// Create new note
router.post("/", async (req, res) => {
  const { title, content } = req.body;
  const note = await Note.create({ title, content });
  res.json(note);
});

// Delete note
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note deleted" });
});

export default router;
