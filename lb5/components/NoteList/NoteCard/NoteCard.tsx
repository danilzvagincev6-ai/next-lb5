'use client'

import { useState } from 'react'

type Note = {
  userId: number
  id: number
  title: string
  completed: boolean
}

const NoteCard = ({ note }: { note: Note }) => {
  const [isCompleted, setIsCompleted] = useState(note.completed)

  return (
    <div onClick={() => setIsCompleted(!isCompleted)} style={{ cursor: 'pointer' }}>
      <p>{note.title}</p>
      <p>ID: {note.id} • User: {note.userId}</p>
      <p>{isCompleted ? 'Completed' : 'In Progress'}</p>
    </div>
  )
}

export default NoteCard