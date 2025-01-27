import React from 'react';
import '../styles/index.css';

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-description">
          We’d love to hear from you! Reach out to us through any of the following ways:
        </p>
        <ul className="contact-info">
          <li><strong>Email:</strong> info@savorybites.com</li>
          <li><strong>Phone:</strong> +123 456 7890</li>
          <li><strong>Address:</strong> 123 Food Street, City, Country</li>
        </ul>
        <form className="contact-form">
          <label className="form-label">
            Name:
            <input type="text" name="name" placeholder="Your Name" required className="form-input" />
          </label>
          <label className="form-label">
            Email:
            <input type="email" name="email" placeholder="Your Email" required className="form-input" />
          </label>
          <label className="form-label">
            Message:
            <textarea name="message" placeholder="Your Message" required className="form-textarea"></textarea>
          </label>
          <button type="submit" className="form-button">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
