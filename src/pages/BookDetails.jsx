
import { Link, useParams } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();

  return (
    <div className="book-details">
      <h1>Book Details</h1>

      <p>Book ID: {id}</p>

      <Link to="/books" className="view-button">
        ← Back to Book Catalog
      </Link>
    </div>
  );
}

export default BookDetails;
