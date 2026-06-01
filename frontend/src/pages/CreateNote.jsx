import React, { useContext, useState } from 'react'
import { NoteContext } from '../context/NoteContext'
import { useNavigate } from 'react-router-dom';


const CreateNote = () => {
  const {createNote}=useContext(NoteContext);
  const [data, SetData]=useState({
    title:"",
    content:""
  })

  const navigate=useNavigate()
  const handleSubmit=(e)=>{
    e.preventDefault();
    createNote(data);
    navigate("/")
  }
  return (
    <div className='flex justify-center items-center w-full min-h-screen'>
      <div className='flex flex-col items-center w-md px-10 rounded-lg bg-gray-700 border-2 border-gray-900'>
        <h2 className='text-2xl text-gray-300 font-bold pt-4 pb-2'>Create Your Note</h2>
        <form className='flex flex-col justify-center w-full pt-4 gap-y-4'>
          <input type="text" placeholder='Enter Title' className='w-full p-2 focus:ring-2 focus:ring-blue-500 border outline-none focus:border-none rounded-md' value={data.title} onChange={(e)=>SetData({...data, title:e.target.value})}/>
          <textarea rows={4} placeholder='Write Your Content...' className='w-full p-2 focus:ring-2 focus:ring-blue-500 border outline-none focus:border-none rounded-md' value={data.content} onChange={(e)=>SetData({...data, content:e.target.value})}></textarea>
        </form>
        <button className='w-full px-4 py-2 mt-4 mb-4 bg-blue-500 rounded-sm text-xl' onClick={handleSubmit}>Add Note</button>
      </div>
    </div>
  )
}

export default CreateNote