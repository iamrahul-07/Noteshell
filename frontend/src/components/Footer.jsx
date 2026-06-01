import React from 'react'

const Footer = () => {
  return (
    <footer className='flex justify-center items-center py-3 text-lg'>
      <span className='text-gray-300 mr-2'>{new Date().getFullYear()}</span> <span className='text-blue-500'>NoteShell</span>. <span className='ml-2'>All Rights Reserved</span>.
    </footer>
  )
}

export default Footer