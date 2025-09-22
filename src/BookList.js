import { useState } from "react";

export default function BookList({ books, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", author: "", year: "" });

  const startEdit = (book) => {
    setEditingId(book.id);
    setEditData({ title: book.title, author: book.author, year: book.year });
  };

  const saveEdit = (id) => {
    onUpdate(id, editData);
    setEditingId(null);
  };

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id} style={{ marginBottom: "10px" }}>
          {editingId === book.id ? (
            <>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              />
              <input
                type="text"
                value={editData.author}
                onChange={(e) => setEditData({ ...editData, author: e.target.value })}
              />
              <input
                type="number"
                value={editData.year}
                onChange={(e) => setEditData({ ...editData, year: e.target.value })}
              />
              <button onClick={() => saveEdit(book.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <b>{book.title}</b> by {book.author} ({book.year})
              <button onClick={() => startEdit(book)}>Edit</button>
              <button onClick={() => onDelete(book.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
