import express from 'express'
import { createNote, deleteNote, getAllNotes, updateNote } from '../controllers/note.controller.js';

const routes=express.Router();

routes.post('/create-note', createNote)
routes.get('/get-note', getAllNotes);
routes.put('/update-note/:id', updateNote);
routes.delete('/delete-note/:id', deleteNote)
export default routes;