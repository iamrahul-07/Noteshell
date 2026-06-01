import { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../api/url.js";

export const NoteContext=createContext();

export const NoteProvider=({children})=>{
    const [notes, setNotes]=useState([]);
const [loading, setLoading]=useState(true)


//Get All Notes
const getNotes=async()=>{
    setLoading(true);
    try {
        const response=await BACKEND_URL.get('/get-note');
        setNotes(response.data.notes);
        console.log(response.data.notes)
    } catch (error) {
        console.log("Error Fetching Notes", error)
    }finally{
        setLoading(false);
    }
}
useEffect(()=>{
    getNotes();
},[])

//Create Note
const createNote=async(note)=>{
    const response=await BACKEND_URL.post('/create-note', note);
    setNotes([response.data.note, ...notes]);
}

//Update Note
const updateNote=async(id, updateNote)=>{
    const response=await BACKEND_URL.put(`/update-note/${id}`, updateNote)
    setNotes(notes.map((note)=>note._id===id ? response.data.updatedNote : note))
}

//Delete Note
const deleteNote=async(id)=>{
    await BACKEND_URL.delete(`/delete-note/${id}`);
    setNotes(notes.filter((note)=>note._id!==id))
}


return(
    <NoteContext.Provider value={{notes, loading, getNotes, createNote, updateNote, deleteNote }}>
        {children}
    </NoteContext.Provider>
)
}