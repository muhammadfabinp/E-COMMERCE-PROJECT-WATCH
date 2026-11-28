
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <main className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">THE ART OF TIME</p>

          <h1> Own Your<br /> Perfect Moment.</h1>

          <p className="hero-description">
            Discover timeless elegance with the KAIROS collection.
            Crafted for moments that matter.
          </p>
<Link to="/products" className="hero-button">
            Explore Collection
</Link>
</div>

<div className="hero-image">
          <img
            src="/images/products/chrono-elite.jpg"
            alt="KAIROS Chrono Elite"
          />
</div>
      </section>

    </main>
  );
}

export default Home;
