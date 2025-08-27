// TODO: this file :)
import express from "express";
import { getNotes, getNoteById, addNote } from "../db/notes.js";
const router = express.Router();
export default router;

//send all notes
router
    .route("/")
    .get((req, res) => {
        res.json(getNotes());
    });

//add a new note
router
    .route("/")
    .post((req, res) => {
        const { text } = req.body;
        if (req.body === undefined) {
            return res.status(400).send("Request must have a body.");
        }
        if (text === undefined) {
            return res.status(400).send("New note must have text.");
        }
        const obj ={id, text};
        res.status(201).json(obj);
    });

//get a note by ID
router
    .route("/:id")
    .get((req, res) => {
    const id = Number(req.params.id);
    const note = getNoteById(id);

    if (!note) {
        return res.status(404).send(`Note with ID ${id} not found.`);
    }
    res.json(note);
});


