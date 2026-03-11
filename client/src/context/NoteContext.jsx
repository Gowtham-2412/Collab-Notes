import React, { createContext } from 'react'

export const NoteContext = createContext();

export const NoteProvider = ({children}) => {

  const createNote = ({title})=> {
     
  }
  const deleteNote = ()=> {

  }
  const updateNote = ()=> {

  }

  return (
    <NoteContext.Provider value={{ createNote, deleteNote, updateNote }}>
      {children}
    </NoteContext.Provider>
  )

}


