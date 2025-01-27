import React from 'react';
import '../styles/index.css';

function About() {
  return (
    <div className="container">
      <h1 className="about-title animate-fade-slide">Welcome to Savory Bites</h1>
      <p className="about-subtitle animate-fade-delay">
        Where delicious flavors meet unforgettable memories!
      </p>

      {/* Restaurant Image */}
      <div className="image-container animate-zoom">
        <img
          src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" // تم تقليل الحجم
          alt="Restaurant"
          className="about-image"
        />
      </div>

      <h2 className="section-title animate-slide-left">Our Story</h2>
      <p>
        Savory Bites was founded in 2020, and since then, we have been offering
        our customers a unique dining experience that combines tradition and
        modernity. We believe that food is not just about nourishment—it's an
        art and a memory that stays with you forever.
      </p>

      {/* Dish Image */}
      <div className="image-container animate-zoom">
        <img
          src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" // تم تقليل الحجم
          alt="Dish"
          className="about-image"
        />
      </div>

      <h2 className="section-title">What Makes Us Special</h2>
      <p>
        At Savory Bites, we are committed to serving our dishes with the
        highest standards of quality. We use fresh, carefully selected
        ingredients and present them in innovative ways that delight your
        senses.
      </p>

      <h2 className="section-title">Our Values</h2>
      <div className="values animate-fade">
        <div className="value-item">
          <img
            src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQeyf-0Dds17kcSoK2KxaYN2eGraY3RzIw8oaGzygdky0-3vDtW"
            alt="Quality"
            className="value-image" // أضفنا كلاس جديد للصور الصغيرة
          />
          <h3>Quality</h3>
          <p>We carefully select ingredients to ensure the best taste.</p>
        </div>
        <div className="value-item">
          <img
            src="https://th.bing.com/th/id/OIP.4qzkaGWsaYFL7rnRIWP9lgHaEK?rs=1&pid=ImgDetMain"
            alt="Creativity"
            className="value-image" // أضفنا كلاس جديد للصور الصغيرة
          />
          <h3>Creativity</h3>
          <p>Our dishes are designed to impress and leave you with wonderful memories.</p>
        </div>
        <div className="value-item">
          <img
            src="https://rowadbusiness.com/post/wp-content/uploads/%D8%B5%D9%88%D8%B1-%D8%A7%D9%83%D9%84-%D9%88%D8%B7%D8%B9%D8%A7%D9%85-%D8%A7%D9%84%D9%85%D8%B5%D8%AF%D8%B1-%D8%A8%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84.jpeg"
            alt="Hospitality"
            className="value-image" // أضفنا كلاس جديد للصور الصغيرة
          />
          <h3>Hospitality</h3>
          <p>We want you to feel at home with every bite you take.</p>
        </div>
      </div>

      {/* Team Image */}
      <div className="image-container animate-zoom">
        <img
          src="https://images.unsplash.com/photo-1554672408-730436b60dde?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" // تم تقليل الحجم
          alt="Team"
          className="about-image"
        />
      </div>

      <h2 className="section-title">Our Team</h2>
      <p>
        Behind every delicious dish is a passionate team of chefs and staff who
        work hard to deliver the best experience.
      </p>

      <h2 className="section-title">Our Vision</h2>
      <p>
        We aspire to be your go-to destination for every occasion, whether it's
        a family dinner, a gathering with friends, or even a quick meal on a
        busy day.
      </p>
    </div>
  );
}

export default About;