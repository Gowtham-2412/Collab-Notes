import Note from "../models/noteModel.js";
import User from "../models/userModel.js";

const createNote = async (req, res) => {
    const { title, content = '' } = req.body;

    if(!title) {
        return res.status(400).json({msg:"Title is required"})
    }
    try {
        const newNote = await Note.create({
            title,
            content,
            owner:req.user._id,
        });
        res.status(201).json(newNote)
    } catch (error) {
        console.log(error)
        res.status(500).json({msg:"Failed to create note"})
    }

}   

const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            $or:[
                {owner:req.user._id},
                {collaborators:req.user._id}
            ]
        }).sort({updatedAt: -1});
        res.status(200).json(notes);
    } catch (error) {
        console.error('Failed to fetch notes:', error);
    }
}

const getNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({msg:"Note Not Found"})
        const userId = req.user._id.toString();
    if (
      note.owner.toString() !== userId &&
      !note.collaborators.includes(userId)
    ) {
      return res.status(403).json({ msg: "Access denied" });
    }
    res.json(note)
    } catch (error) {
        console.error("Failed to fetch note:", error);
    }
}

const updateNote = async (req, res) => {
    const { id } = req.params;
    const exists = await Note.findById(id)
    if(!exists) {
        return res.status(404).json({msg:"Notes not found"})
    }
    const isOwner = exists.owner.toString() === req.user._id.toString();
    if(!isOwner) {
        return res.status(401).json({msg:"You are not the owner of this note"})
    }
    try {
        const updatedNote = await Note.findByIdAndUpdate(id, req.body, {new:true})
        res.status(200).json(updatedNote)
    } catch (error) {
        console.log(error)
        res.status(401).json({msg:"Can't update note"})
    }
}

const deleteNote = async (req, res) => {
    const { id } = req.params;
    const exists = await Note.findById(id)
    if(!exists) {
        return res.status(404).json({msg:"Note not found"})
    }
    const isOwner = exists.owner.toString() === req.user._id.toString();
    if(!isOwner) {
        return res.status(401).json({msg:"You are not the owner of this note"})
    }
    try {
        await Note.findByIdAndDelete(id)
        res.status(200).json({ msg: "Note deleted successfully" });
    } catch (error) {
        res.status(400).json({msg:"failed to delete the file"})
    }
}
const joinNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({msg:"Note not Found"})
        const userId = req.user._id.toString();
        const isOwner = note.owner.toString() === userId;
        const isCollaborator = note.collaborators.includes(userId);
        if(!isOwner || !isCollaborator) {
            note.collaborators.push(userId);
            await note.save();
        }
        res.status(200).json({ msg: "Joined note successfully", note });
    } catch (error) {
        console.error("join note failed:", error)
    }
}

export { createNote, getNotes, getNote, updateNote, deleteNote, joinNote }