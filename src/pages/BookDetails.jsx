
import { Link, useParams } from "react-router-dom";
import books from "../books";

function BookDetails() {
  const { id } = useParams();

  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <div className="book-details">
        <h1>Book Not Found</h1>
        <Link to="/books" className="view-button">
          Back to Book Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="book-details">
      <h1>Book Details</h1>

      <p><strong>Book ID:</strong> {book.id}</p>
      <p><strong>Title:</strong> {book.title}</p>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Availability:</strong> {book.availability}</p>

      <Link to="/books" className="view-button">
        ← Back to Book Catalog
      </Link>
    </div>
  );
}

export default BookDetails;
