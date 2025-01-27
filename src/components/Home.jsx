import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/index.css';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to Savory Bites – Where Every Bite Tells a Story!</h1>
          <p>At Savory Bites, we believe that food is more than just nourishment – it's an experience...</p>
          <Link to="/menu" className="btn-primary">Explore Our Menu</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>About Us</h3>
            <p>Savory Bites is a modern restaurant offering a unique culinary experience. Our passion for food is reflected in every dish we serve.</p>
          </div>
          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p>Email: info@savorybites.com</p>
            <p>Phone: +123 456 7890</p>
            <p>Address: 123 Food Street, City, Country</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Savory Bites. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;