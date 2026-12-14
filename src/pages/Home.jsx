
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Book Library</h1>
      <p>Explore the available books in our library.</p>

      <Link to="/books">View Book Catalog</Link>
    </div>
  );
}

export default Home;
