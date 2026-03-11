import React from 'react'
import axios from 'axios';
import { useEffect } from 'react'
import { useState } from 'react';
import NotePreview from '../components/NotePreview';
import addbtn from '../assets/addbtn.svg'
import CreatePop from '../components/CreatePop';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';

const Home = () => {

  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState(false)
  const navigate = useNavigate();
 
  useEffect(() => {
    const fetchnotes = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/notes`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setNotes(res.data);
      } catch (error) {
        console.error('Error fetching notes:', error);
      }
    }
    fetchnotes();
  }, []);

  const handleSubmit = async ({title, mode}) => {
    try {
      const token = localStorage.getItem('token')

      if(mode === 'create') {
        const res = await axios.post(`${API_BASE_URL}/api/notes`, { title, content:'' }, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        navigate(`/note/${res.data._id}`)
      }
      if(mode === 'join') {
        await axios.post(`${API_BASE_URL}/api/notes/${title}/join`, {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        navigate(`/note/${title}`)
      }
    } catch (error) {
      console.error('Error handling note action:', error);
      alert('Something went wrong. Try again.');
    }
  }
  return (
    <>
      <div className='mx-auto w-full max-w-5xl px-2 pb-24 pt-10'>
        <div className='mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-700 bg-slate-900/40 p-5'>
          <div>
            <h1 className='text-2xl font-semibold text-white'>Your Notes</h1>
            <p className='mt-1 text-sm text-slate-400'>Create a note or join one with a room ID.</p>
          </div>
          <button onClick={()=>setNewNote(true)} className='rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400'>
            New Note
          </button>
        </div>

        {notes.length === 0 ? (
          <div className='mt-8 rounded-2xl border border-dashed border-slate-600 bg-slate-900/30 px-6 py-14 text-center'>
            <h2 className='text-xl font-semibold text-slate-200'>No notes yet</h2>
            <p className='mx-auto mt-2 max-w-md text-sm text-slate-400'>
              Start by creating your first note or join a shared note from the button below.
            </p>
            <button
              onClick={() => setNewNote(true)}
              className='mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2 font-medium text-slate-900 transition hover:bg-blue-400'
            >
              <img src={addbtn} alt="" className='w-5' />
              Create or Join
            </button>
          </div>
        ) : (
          <div className='flex flex-col items-center py-4'>
            {notes.map((note)=>(
              <NotePreview key={note._id} note={note} />
            ))}
          </div>
        )}

        <button onClick={()=>setNewNote(true)} className='fixed bottom-8 right-6 flex w-36 items-center justify-evenly rounded-xl bg-blue-400 p-1.5 text-lg font-medium text-gray-800 transition-colors duration-200 hover:bg-blue-500'>
          <img src={addbtn} alt="" className='w-8' /><p>New Note</p>
        </button>
      </div>
      {
        newNote &&
        (
          <CreatePop 
          onClose = {()=>setNewNote(false)}
          onSubmit = {handleSubmit}
          />
        )
      }
    </>
  )
}

export default Home
