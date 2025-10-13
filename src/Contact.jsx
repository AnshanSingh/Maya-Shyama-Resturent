import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="container-fluid contact">
      <div className="container">
        <h2 className="font-dancing-script text-white contact-heading">
          Contact Us
        </h2>
        <div className="row mt-4">
          <div className="col-12 col-md-3 col-sm-2">
            <div className="item1 border">
              <div className="item1-img">
              <img src="orange.png" alt="" />
              <h3 style={{color: '#416940', marginLeft:' 25px'}}>Sweet Oranges</h3>
              <h4 style={{color: '#416940', marginLeft:' 25px'}}>Fruit Oranges</h4>
              <h5 style={{color: '#416940', marginLeft:' 25px'}}>₹119.00</h5>
              <button style={{marginLeft:' 25px'}} className="addCart"><i class="fa-solid fa-cart-plus"></i>Add to cart</button>
              </div>
            </div>
          </div>
           <div className="col-12 col-md-3 col-sm-2 parent-item">
            <div className="item1 border">
               <div className="item1-img">
              <img src="pear.png" alt="" />
              <h3 style={{color: '#416940', marginLeft:' 25px',}}>Sweet Oranges</h3>
              <h4 style={{color: '#416940', marginLeft:' 25px'}}>Fruit Oranges</h4>
              <h5 style={{color: '#416940', marginLeft:' 25px'}}>₹119.00</h5>
              <button style={{marginLeft:' 25px'}} className="addCart"><i class="fa-solid fa-cart-plus"></i>Add to cart</button>
              </div>
            </div>
          </div>
           <div className="col-12 col-md-3 col-sm-2">
            <div className="item1 border">
               <div className="item1-img">
              <img src="pineapple.png" alt="" />
              <h3 style={{color: '#416940', marginLeft:' 25px'}}>Sweet Oranges</h3>
              <h4 style={{color: '#416940', marginLeft:' 25px'}}>Fruit Oranges</h4>
              <h5 style={{color: '#416940', marginLeft:' 25px'}}>₹119.00</h5>
              <button style={{marginLeft:' 25px'}} className="addCart"><i class="fa-solid fa-cart-plus"></i>Add to cart</button>
              </div>
            </div>
          </div>
           <div className="col-12 col-md-3 col-sm-2">
            <div className="item1 border">
               <div className="item1-img">
              <img src="strawberry.png" alt="" />
              <h3 style={{color: '#416940', marginLeft:' 25px'}}>Sweet Oranges</h3>
              <h4 style={{color: '#416940', marginLeft:' 25px'}}>Fruit Oranges</h4>
              <h5 style={{color: '#416940', marginLeft:' 25px'}}>₹119.00</h5>
              <button style={{marginLeft:' 25px'}} className="addCart"><i class="fa-solid fa-cart-plus"></i>Add to cart</button>
              </div>
            </div>
          </div>
        </div>


          <div className="phone-1">
            <img src="phone.png" alt="" />
          </div>

          <div className="phone-img"> {/* overlap -img */}
            <img src="phone.png" alt="" />
          </div>

          <div className="delivery-boy bg-white">
            <div className="on-time d-flex align-items-center justify-content-between">
              <div className="img-side">
                <img src="delivery.png" alt="" />
              </div>
              <div className="text-side">
                <article>Making The Market To <br /> <span style={{color: "#416940"}}>Your Home</span></article>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Repellendus illum aut eveniet officiis quae eligendi sapiente, <br /> culpa accusantium sit possimus.</p>
              </div>
            </div>
          </div>
       
        <div className="d-flex align-items-center justify-content-between">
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
          <div className="right-container">
                <button className="btn p-2">Book A Table</button>
          </div>
        </div>
        <br />
      </div>
    </div>
  );
};

export default Contact;
