import React from "react";
import "./home.css";
import { useState } from "react";
import { useEffect } from "react";

const slides = [
  {
    image: "/pepsi.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, ipsum? Tenetur optio perferendis autem expedita  eum quam ad ea in reiciendis totam quod iste quo sunt quis voluptatem dolor laboriosam aliquid aspernatur est, quas reprehenderit consequuntur tempore. Eligendi, esse. Nam magnam possimus fugit omnis repellat est consectetur natus velit! Possimus!",
  },
  {
    image: "/burger1.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab maxime, explicabo eligendi veniam ipsam libero saepe minus labore voluptatem ullam quos iste, voluptate mollitia quam sint itaque deserunt in quaerat quo debitis quae est aliquid. Exercitationem, facere aliquid. Beatae odio id dignissimos a facere quasi nostrum corporis esse inventore recusandae.",
  },
  {
    image: "/food.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam voluptatibus ipsam quasi, excepturi sequi repudiandae soluta magnam facere quo. Necessitatibus molestiae dolorem, ad minus totam modi assumenda architecto iure, eveniet reiciendis dignissimos expedita quibusdam consequuntur est obcaecati repellendus fuga provident tenetur aut nulla.",
  },
];
const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="container-fluid mt-0 home">
      <div className="container box">
        <h2 className="text-white">
          <span className="font-dancing-script mb-3">Fast Food Resturent</span>
        </h2>
        <div className="container">
          <p className="text-white me-3 p-2">{slides[currentIndex].text}</p>
          <button className="btn btn-warning text-white">Order Now</button>
        
        <img src={slides[currentIndex].image} alt="food" />
        <div className="dots mt-3">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
            ></span>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
