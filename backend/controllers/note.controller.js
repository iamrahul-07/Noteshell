import Note from "../model/note.model.js";

export const createNote=async(req, res)=>{
    try {
        const {title, content}=req.body;
        if(!title || !content){
            return res.status(400).send("Title and content is important");
        }
        const note=new Note({title, content});
        await note.save();
        return res.status(201).json({note});
    } catch (error) {
        return res.status(500).send({Message:error.message});
    }
}
export const getAllNotes=async(req, res)=>{
    try {
        const notes=await Note.find().sort({createdAt: -1});
        if(!notes){
            return res.status(404).send("Notes not found");
        }
        return res.status(200).json({notes});
    } catch (error) {
        return res.status(500).send({Message:error.message});
    }
}

export const updateNote=async(req, res)=>{
    try {
        const {title, content}=req.body;
        const {id}=req.params
        console.log(title, content, id);
        if(!id){
            return res.status(404).send("note not found")
        }
        const updatedNote=await Note.findByIdAndUpdate(id, {title, content}, {new:true});
        return res.status(200).json({updatedNote});
    } catch (error) {
        return res.status(500).send({Message:error.message});
    }
}

export const deleteNote=async(req, res)=>{
    try {
        const {id}=req.params;
        if(!id){
            return res.status(404).send("Note not found");
        }
        await Note.findByIdAndDelete(id);
        return res.status(200).json({message:"Note deleted successfully"});
    } catch (error) {
        return res.status(500).send({Message:error.message});
    }
}