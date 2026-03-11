import express from 'express';
import { createNote, deleteNote, getNotes, getNote, updateNote, joinNote } from '../controllers/noteController.js';
import protect from '../middlewares/authMiddleware.js';

const noteRouter = express.Router();

noteRouter.post('/', protect, createNote)
noteRouter.get('/', protect, getNotes)
noteRouter.get('/:id', protect, getNote)
noteRouter.put('/:id', protect, updateNote)
noteRouter.delete('/:id', protect, deleteNote);
noteRouter.post('/:id/join', protect, joinNote)

export default noteRouter;