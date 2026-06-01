import React, { useContext } from 'react'
import { NoteContext } from '../context/NoteContext';
import Notecard from '../components/Notecard';

const Home = () => {
    const {notes, loading}=useContext(NoteContext);
    if(loading){
      return(
        <div className='flex justify-center items-center min-h-screen text-xl font-bold text-gray-600'>
          <h1>Loading...</h1>
        </div>
      )
    }
    if(notes.length===0){
      return(
        <div className='flex justify-center items-center min-h-screen text-xl text-gray-700'>
          <p>No Notes Available. Add Some Notes.</p>
        </div>
      )
    }
  return (
    <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-x-16'>
      {notes.map((note)=>{
        return <Notecard key={note._id} note={note}/>
      })}
    </div>
  )
}

export default Home