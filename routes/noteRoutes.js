const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const auth = require("../middleware/authMiddleware");

// 1. CREATE NOTE
router.post("/", auth, async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            owner: req.user.id
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. READ NOTES
router.get("/", auth, async (req, res) => {
    try {
        const notes = await Note.find({
            owner: req.user.id
        });

        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. UPDATE NOTE
router.put("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.id },
            { title: req.body.title, content: req.body.content },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.json({
            message: "Note updated successfully",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. DELETE NOTE
router.delete("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.json({
            message: "Note deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;