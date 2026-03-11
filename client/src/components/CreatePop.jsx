import React, { useState } from 'react'

const CreatePop = ({ onClose, onSubmit }) => {

  const [title, setTitle] = useState('');
  const [mode, setMode] = useState('create');

  const handleSubmit = () => {
    if(!title.trim()) return alert('Please enter a title or room ID')
      onSubmit({ title, mode });
      onClose();
  }

  return (
     <div
      className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#202124] rounded-xl p-6 w-[90%] max-w-md shadow-lg"
        onClick={(e) => e.stopPropagation()} 
      >
        <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">Create or Join Note</h2>

        <input
          type="text"
          placeholder={mode === 'create' ? 'Enter Title' : 'Enter Room ID'}
          className="w-full focus:outline-none p-2 rounded mb-4 bg-gray-700 text-slate-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-1 text-gray-300">
            <input
              type="radio"
              name="mode"
              value="create"
              checked={mode === 'create'}
              onChange={() => setMode('create')}
            />
            Create
          </label>
          <label className="flex items-center gap-1 text-gray-300">
            <input
              type="radio"
              name="mode"
              value="join"
              checked={mode === 'join'}
              onChange={() => setMode('join')}
            />
            Join
          </label>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
        >
          {mode === 'create' ? 'Create Note' : 'Join Note'}
        </button>
      </div>
    </div>
  )
}

export default CreatePop
