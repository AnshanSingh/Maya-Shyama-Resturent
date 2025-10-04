import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <div className="container-fluid footer">
      <br />
      <div className="container">
        <div className="d-flex align-items-center justify-content-between text-dark bg-warning p-2 rounded-4">
          <div className="d-flex align-items-center footer-section">
            <i class="fa-solid fa-thumbs-up"></i>
            <div className="pin-msg">
              <h5 className="ms-3">Enjoyed Your Meal ? Leave us a review</h5>
            </div>
          </div>
          <div className="icons">
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-whatsapp"></i>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <div className="address text-white">
            <p>Address</p>
            <h4>
              {" "}
              Plot No. 240, ITI Road, Patel Nagar Rd,
              <br /> Fatehpur, Uttar Pradesh 212601
            </h4>
            <p>Call Us</p>
            <h4>(255) 352-6258</h4>
            <div className="icon mt-2">
              <i class="fa-brands fa-facebook"></i>
              <i class="fa-brands fa-instagram"></i>
              <i class="fa-brands fa-twitter"></i>
              <i class="fa-brands fa-whatsapp"></i>
            </div>
          </div>
          <div class="cut-box">
            <h3>Store Hours</h3>
            <p>Monday: 11am - 9pm</p>
            <p>Saturday: 12pm - 5pm</p>
            <p>Wednesday: 1pm - 9pm</p>
            <p>Thursday: 11am - 9pm</p>
            <p>Friday: 11am - 9pm</p>
            <p>Saturday: 12pm - 5pm</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
        <br />
        <br />
        <div class="glow-line"></div>
      </div>
      <br />
    </div>
  );
};

export default Footer;
