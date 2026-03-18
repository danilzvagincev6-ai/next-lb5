import NoteCard from './NoteCard/NoteCard'

type Note = {
  userId: number
  id: number
  title: string
  completed: boolean
}

const NoteList = ({ notes }: { notes: Note[] }) => {
  return (
    <div>
      <h1>Note List</h1>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  )
}

export default NoteList