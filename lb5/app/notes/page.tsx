import { cacheLife } from 'next/cache'
import NoteList from '../../components/NoteList/NoteList'

type Note = {
  userId: number
  id: number
  title: string
  completed: boolean
}

async function getNotes(): Promise<Note[]> {
  'use cache'
  cacheLife('hours')
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
  return res.json()
}

export default async function NotesPage() {
  const notes = await getNotes()
  return (
    <main>
      <NoteList notes={notes} />
    </main>
  )
}