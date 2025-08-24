import express from "express";
import { protect } from "../middleware/authMiddleware.js"; // Middleware to protect routes (check login)
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

router.use(protect); // All routes below require authentication

router.get("/", getNotes);        // Get all notes for logged-in user
router.post("/", createNote);     // Create new note
router.put("/:id", updateNote);   // Update existing note by id
router.delete("/:id", deleteNote); // Delete note by id

export default router;
