import React, { useState } from "react";

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
    const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

 const handleSubscribe = () => {
  if (email.trim() === "") return;

  if (subscribed) {
    setSubscribed(false);
    setEmail("");
  } else {
  
    setSubscribed(true);
  }
};


  return (
    <footer className="footer">
      {/* About Us Section */}
      <div className="footer-section">
        <h3>About Us</h3>
        <p>
          We are a team of passionate web developers providing modern, dynamic
          web solutions for businesses worldwide, named blue tech innovator at Bahirdar University Institute of Technology.
          And also Bahirdar Bus Station provides fast, secure, and reliable online bus
          ticket booking services.
        </p>

        {/* Social Icons */}
        <div className="social-icons">
          <a href="#" title="Facebook"><FaFacebookF /></a>
          <a href="#" title="Twitter"><FaTwitter /></a>
          <a href="#" title="Instagram"><FaInstagram /></a>
          <a href="#" title="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="footer-section">
        <h3>Quick Links</h3>
        <ul className="footer-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>

      {/* Contact Section */}
      <div className="footer-section">
        <h3>Contact</h3>
        <p>Email: support@dreamcoder.com</p>
        <p>Phone: +251 900 000 000</p>
      </div>

      {/* Campany update Section */}
      <div className="footer-section">
  <h3>Company Update</h3>
  <p>Subscribe to our Company Update for the latest updates and offers.</p>

  <input
  type="email"
  className="newsletter-input"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  disabled={subscribed}
/>


  <button
  className="subscribe-btn"
  onClick={handleSubscribe}
>
  {subscribed ? "Sbscribed successfully" : "Subscribe"}
</button>

</div>

    </footer>
  );
}
