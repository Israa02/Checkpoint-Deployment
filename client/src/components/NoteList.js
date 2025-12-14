export default function NoteList({ notes }) {
  return (
    <div>
      {notes.map(note => (
        <div className="card" key={note._id}>
          {note.title}
        </div>
      ))}
    </div>
  );
}
