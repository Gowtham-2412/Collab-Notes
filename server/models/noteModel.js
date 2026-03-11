import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title:{type:String, required:true},
    content:{type:String, default:""},
    owner:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    collaborators:[{type:mongoose.Schema.Types.ObjectId, ref:"User"}]
}, {timestamps:true})

const Note = mongoose.model("Note", noteSchema);

export default Note;
