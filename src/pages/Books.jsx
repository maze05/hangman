
import { Link, useSearchParams } from "react-router-dom";
import books from "../books";
import BookCard from "../components/BookCard";

function Books() {
  const [searchParams] = useSearchParams();
  const selectedGenre = searchParams.get("genre");

  const filteredBooks = selectedGenre
    ? books.filter(
        (book) =>
          book.genre.toLowerCase() === selectedGenre.toLowerCase()
      )
    : books;

  return (
    <div className="catalog">
      <header className="catalog-header">
        <h1>Book Library</h1>
        <p>Explore the collection and discover your next read.</p>
      </header>

      <nav className="filter-nav">
        <Link to="/books">All Books</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {selectedGenre && (
        <h3>Selected genre: {selectedGenre}</h3>
      )}

      <div className="book-list">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            availability={book.availability}
            url={book.url}
          />
        ))}
      </div>
    </div>
  );
}

export default Books;
