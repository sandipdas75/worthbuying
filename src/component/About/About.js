import React from "react";
import "./About.css"; // optional for styling

function About() {
  return (
    <section className="about">
      <div className="about-us-container">
        <h2>About Us</h2>
        <p>
          At <strong>WorthBuying</strong>, we believe in giving quality products
          a second chance. Our mission is simple: to make second-hand shopping
          as easy, affordable, and sustainable as possible.
        </p>

        <p>
          Based in the heart of <strong>Bangalore</strong>, at{" "}
          <strong>Sarjapur</strong> and <strong>Sompura Gate</strong>, we are
          proud to serve our local community with a carefully curated range of
          pre-loved items—from electronics and furniture to books and home
          decor—so you can find great deals without compromising on quality.
        </p>

        <p>
          We’re not just about saving money; we’re about helping you make
          smarter, more eco-friendly choices. By buying used items, you’re
          reducing waste, supporting a circular economy, and keeping perfectly
          good products out of landfills.
        </p>

        <p>
          Our delivery service covers a convenient 10 km radius, ensuring your
          purchases arrive quickly and hassle-free. Whether you're looking for a
          vintage find or a budget-friendly upgrade,{" "}
          <strong>WorthBuying</strong> is here to help you discover treasures
          you can feel good about—right here in Bangalore.
        </p>

        <p>
          Join us in making the world a little greener, one great find at a
          time.
        </p>
      </div>
    </section>
  );
}

export default About;
