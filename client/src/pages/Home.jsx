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
      <div>
        <div className='py-14'>
          {
            notes.map((note)=>(
              <NotePreview key={note._id} note={note} />
            ))
          }
        </div>
        <button onClick={()=>setNewNote(true)} className='flex p-1.5 rounded-xl justify-evenly items-center w-32 text-lg font-medium bg-blue-400 text-gray-800 hover:bg-blue-500 transition-colors duration-200 fixed bottom-8 right-6'>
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
