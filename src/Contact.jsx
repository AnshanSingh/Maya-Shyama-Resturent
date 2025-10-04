import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="container-fluid contact">
      <div className="container">
        <h2 className="font-dancing-script text-white contact-heading">
          Contact Us
        </h2>
        <div className="get-in text-center text-white">
          <h2>How To Get In Touch ?</h2>
         <p className="text-center  m-auto">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos vel non temporibus libero dolorum voluptatem adipisci tempore illum iure expedita?</p>
        </div>
        <div className="d-flex align-items-center justify-content-between">
          <div className="left-container text-white">
            <p className="mb-1 p-0">Address</p>
            <p className="m-0 p-0">
              Plot No. 240, ITI Road, Patel Nagar Rd, Fatehpur, Uttar Pradesh
              212601
            </p>
            <p className="mb-1 p-0">Phone Number</p>
            <p className="m-0 p-0">+91 800 524 XXXX</p>
            <p className="mb-1 p-0">Email Address</p>
            <p className="m-0 p-0">mayashayma@tech.com</p>
            <p className="mt-1 p-0">Follow Me</p>

            <div className="d-flex align-items-center m-0 p-0 insta">
              <div className="btn-square btn btn-primary flex-shrink-0">
                <i className="fa fa-phone text-white"></i>
              </div>
               <div className="btn-square btn btn-primary flex-shrink-0">
              <i className="fa-brands fa-instagram text-white"></i>
              </div>
              <div className="btn-square btn btn-primary flex-shrink-0">
              <i className="fa-brands fa-facebook text-white"></i>
              </div>
              <div className="btn-square btn btn-primary flex-shrink-0">
              <i className="fa-brands fa-whatsapp text-white"></i>
              </div>
            </div>
            {/* <p className="mt-1 p-0">Follow Me</p> */}
          </div>
          <div className="right-container">
            <div className="text-center user-name gap-4">
              <h2 className="text-white">For Fast Services</h2>
                <div className="name d-flex align-items-center mb-2">
                <input type="text" placeholder="Your Name" />
                <input type="text" placeholder="Your Email" />
                </div>
                <div className="massage">
                    <input className="w-100" type="text" placeholder="Phone Number" />
                    <textarea className="w-100 message" name="name" id="" placeholder="message"></textarea>
                </div>
                <button className="btn p-2">Book A Table</button>
            </div>
          </div>
        </div>
        <br />
      </div>
    </div>
  );
};

export default Contact;
