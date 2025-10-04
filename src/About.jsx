import React, { useState, useEffect } from "react";
import "./about.css";

const reviews = [
  {
    name: "Arpit Singh",
    text: "Maya Shayma is my go-to restaurant whenever I crave authentic food. The quality is consistent, the presentation is beautiful, and the staff makes you feel at home.",
    img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d",
  },
  {
    name: "Anjali Shrivastava",
    text: "A perfect mix of tradition and taste. I tried the thali, and it was just like home-cooked food. The ambiance was cozy, and the portion sizes were generous. Great value for money.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  },
  {
    name: "Avinash Gupta",
    text: "Maya Shayma is my go-to restaurant whenever I crave authentic food. The quality is consistent, the presentation is beautiful, and the staff makes you feel at home.",
    img: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c",
  },
  {
    name: "Priya Verma",
    text: "Loved the service and the authentic flavors. Highly recommended!",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    name: "Rohit Mehra",
    text: "The catering service was top notch, everyone praised the food.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Sneha Kapoor",
    text: "Delicious food, warm vibes, and quick service. Will visit again!",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
  },
];

const About = () => {
  const [input, setInput] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [index, setIndex] = useState(0);
  const [isReset, setIsReset] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // start loading
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?f=a"
        );
        if (!res.ok) throw new Error("Network was not OK");

        const json = await res.json();
        const dataArray = Array.isArray(json.meals) ? json.meals : [];
        setInput(dataArray); // store data in state
      } catch (err) {
        setError(err.message); // store error
      } finally {
        setLoading(false); // stop loading
      }
    };
    fetchData();
  }, []);



  const groupedReviews = [];
  for (let i = 0; i < reviews.length; i += 3) {
    groupedReviews.push(reviews.slice(i, i + 3));
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev + 1 >= groupedReviews.length) {
          setIsReset(true);
          return 0;
        }
        setIsReset(false);
        return prev + 1;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [groupedReviews.length]);

    if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container-fluid about">
      <div className="container about-us">
        <h2 className="font-dancing-script text-white about-heading">
          About Us
        </h2>

        <div className="movie-container">
          {input.map((item) => (
            <div key={item.idMeal} className="movie-card">
              <img className="m-0" src={item.strMealThumb} alt={item.strMeal} />
              <p className="text-white m-0 p-0">{item.strMeal}</p>
              <p className="text-white m-0 p-0">{item.strIngredient1}</p>
            </div>
          ))}
        </div>

        {/* Reviews Section */}
        <h2 className="text-center text-white mt-4">
          <span className="font-dancing-script people">
            What The People Think About Us
          </span>
        </h2>

        <div className="review-slider">
          <div
            className="review-track"
            style={{
              transform: `translateX(-${index * 100}%)`,
              transition: isReset ? "none" : "transform 0.6s ease-in-out",
            }}
          >
            {groupedReviews.map((group, gIndex) => (
              <div className="review-group" key={gIndex}>
                {group.map((r, i) => (
                  <div className="review-box" key={i}>
                    <div className="review-header">
                      <img src={r.img} alt={r.name} />
                      <span className="fs-3">{r.name}</span>
                    </div>
                    <p>{r.text} ⭐⭐⭐⭐⭐</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
