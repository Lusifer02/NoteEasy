import React from 'react'

const AddEditNotes = () => {
  return (
    <div>
        <div className="flex flex-col gap-2">
            <label htmlFor="" className="input-label">TITLE</label>
            <input 
            type="text" 
            className="text-2xl text-slate-950 outline-none" 
            placeholder='Gym at 5 AM'/>
        </div>

        <div className="flex">
            <label htmlFor="" className="inputlabel">CONTENT</label>
            <textarea
            rows={5}
            className="text"
            placeholder='content..'
            ></textarea>
        </div>
    </div>
  )
}

export default AddEditNotes