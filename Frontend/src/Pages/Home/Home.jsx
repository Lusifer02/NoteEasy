import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import NotesCard from '../../Components/Cards/NotesCard'
import { MdAdd } from 'react-icons/md'
import AddEditNotes from './AddEditNotes'

const Home = () => {
  return (
    <>
    <Navbar />

    <div className="container mx-auto">
      <div className="grid grid-cols-3 gap-4 mt-8">
        <NotesCard 
      title="Meeting on 7th April"
      date="7th April, 2024"
      content="This is to remind you about the meeting scheduled on 7th April at 10 AM."
      tags="#meeting"
      isPinned={true}
      onEdit={() => {}}
      onDelete={() => {}}
      onPinNote={() => {}}
      />
      </div>
    </div>
    <button className='w-16 h-16 flex items-center justify-center rounded-2xl bg-primary hover:bg-blue-600 absolute right-10 bottom-10' onClick={() => {}}>
      <MdAdd className="text-white" />
    </button>

    <AddEditNotes />
    </>
  )
}

export default Home