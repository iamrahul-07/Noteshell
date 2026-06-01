import React, { useContext, useState } from "react";
import { NoteContext } from "../context/NoteContext";


const Notecard = ({note}) => {
  const { deleteNote, updateNote } = useContext(NoteContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: note.title,
    content: note.content,
  });
  const handleSubmit=(e)=>{
    e.preventDefault();
    updateNote(note._id, editData);
    setIsEditing(false);
  }
  return <div className="w-96 px-8 py-4 bg-gray-500 rounded-xl mt-4 flex mx-auto md:gap-x-2">
    {isEditing ?
    <div className="flex flex-col">
        <form className="flex flex-col gap-y-4">
            <input type="text" placeholder="Enter New Title" value={editData.title} onChange={(e)=>setEditData({...editData, title: e.target.value})} className="border-2 focus:ring-1 focus:ring-blue-500 p-3 bg-white text-gray-800 outline-none w-full rounded-lg focus:border-none"/>
            <textarea rows={3} placeholder="Enter New Content" value={editData.content} onChange={(e)=>setEditData({...editData, content: e.target.value})} className="border-2 focus:ring-1 focus:ring-blue-500 p-3 bg-white text-gray-800 outline-none w-full rounded-lg focus:border-none"></textarea>
        </form>
        <div className="flex gap-x-2 py-4 justify-start">
            <button className="bg-blue-500 text-white rounded-lg shadow-lg px-4 py-2" onClick={handleSubmit}>Save</button>
            <button onClick={()=>setIsEditing(false)} className="bg-red-500 text-white rounded-lg shadow-lg px-4 py-2">Cancel</button>
        </div>
    </div>
    :
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <h2 className="text-lg text-gray-900 font-bold">{note.title}</h2>
        <p className="text-lg text-gray-900">{note.content}</p>
      </div>
      <div className="flex gap-x-4 justify-between">
        <div className="flex justify-center items-center text-gray-800">{new Date(note.createdAt).toLocaleDateString("en-GB", {
          day:"numeric",
          month:"short",
          year:"numeric"
        })}</div>
        <div className="flex gap-x-4 justify-end"><button className="bg-green-500 text-white border-2 rounded-lg shadow-lg px-3 py-1.5" onClick={()=>setIsEditing(true)}>Update</button>
        <button className="bg-red-500 text-white border-2 rounded-lg shadow-lg px-3 py-1.5" onClick={()=>deleteNote(note._id)}>Delete</button></div>
      </div>
    </div>
    }
  </div>;
};

export default Notecard;
