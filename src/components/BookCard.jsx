
import { Link } from "react-router-dom";

function BookCard({ id, title, author, genre, availability, url }) {
  return (
    <div className="book-card">
      <span className="book-id">{id}</span>
      <h2>{title}</h2>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p>
        <strong>Availability:</strong>{" "}
        <span className={availability === "Available" ? "available" : "loan"}>
          {availability}
        </span>
      </p>

      <Link to={url} className="view-button">
        View Book
      </Link>
    </div>
  );
}

export default BookCard;
