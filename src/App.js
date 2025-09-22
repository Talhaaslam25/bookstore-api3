import { useEffect, useState } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";


function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  const handleAdd = async (book) => {
    await createBook(book);
    loadBooks();
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  const handleUpdate = async (id, updatedBook) => {
    await updatedBook(id, updatedBook);
    loadBooks();
  };

  const handleDeleteAll = async () => {
    await deleteAllBooks();
    loadBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Book Store</h1>
      <BookForm onAdd={handleAdd} />
      <button onClick={handleDeleteAll} style={{ marginBottom: "20px" }}>
        Delete All Books
      </button>
      <BookList books={books} onDelete={handleDelete} onUpdate={handleUpdate} />
    </div>
  );
}

export default App;
