import React from 'react';

// You can import your own CSS file to style this component or use inline styles.
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-us-container">
      <h1>Contact Us</h1>
      <p>We’d love to hear from you! Whether you have a question, need assistance, or want to learn more about our products, feel free to get in touch.</p>

      <div className="contact-details">
        <h2>Our Details</h2>
        <ul>
          <li><strong>Name:</strong> Sandip</li>
          <li><strong>Address:</strong> WorthBuying, Sarjapur Road, Sompura Gate, Bangalore, Karnataka, India</li>
          <li><strong>Phone Number:</strong> +91 7676471545</li>
          <li><strong>Email:</strong> <a href="mailto:your-email@example.com">worthbuyingsjblr@gmail.com
</a></li>
          <li><strong>Business Hours:</strong>
            <ul>
              <li>Monday – Saturday: 10:00 AM – 7:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ContactUs;
