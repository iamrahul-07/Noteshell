import React from 'react'
import { GiOpenBook } from "react-icons/gi";
import {NavLink, useNavigate} from 'react-router-dom'


const Navbar = () => {
  const navigate=useNavigate();
  return (
    <div className='flex justify-around bg-gray-900 font-bold sticky top-0 z-50'>
      <div className='flex justify-center items-center gap-x-4 text-xl py-3 cursor-pointer' onClick={()=>navigate("/")}>
        <GiOpenBook className='text-2xl'/>
      <h2>NoteShell</h2>
      </div>
      <div className='flex justify-center items-center gap-x-4 text-xl py-3'>
        <NavLink to="/" className={({isActive})=> isActive ? "text-blue-500" : "text-gray-300"}>Home</NavLink>
        <NavLink to="/create" className={({isActive})=> isActive ? "text-blue-500" : "text-gray-300"}>CreateNote</NavLink>
      </div>
    </div>
  )
}

export default Navbar