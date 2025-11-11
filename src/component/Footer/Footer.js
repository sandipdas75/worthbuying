import React from "react";
import "./Footer.css"; // optional CSS for styling

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-nav">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </nav>
      <div className="social-links">
        <h2>Follow Us</h2>
        <ul>
          <li>
            <a
              href="https://www.facebook.com/share/17dYKgAmPd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/worthbuyingsarjapurblr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
          {/* Add other social media links here */}
        </ul>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} My Website. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
