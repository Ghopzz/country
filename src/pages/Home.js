import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">

      <h1>🌎 Welcome to Countries Explorer</h1>

      <p>
        Explore detailed information about every country
        around the world.
      </p>

      <Link to="/countries">
        <button className="explore-btn">
          Explore Countries
        </button>
      </Link>

    </div>
  );
}

export default Home;