import React, { useEffect, useRef, useState } from "react";
import "./Titlecard.css";
import { Link } from "react-router-dom";
console.log("TMDB Token:", import.meta.env.VITE_TMDB_ACCESS_TOKEN);
console.log(import.meta.env);

const Titlecard = ({
  title,
  category = "now_playing",
}) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cardRef = useRef(null);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
    },
  };

  const handleWheel = (event) => {
    event.preventDefault();

    if (cardRef.current) {
      cardRef.current.scrollLeft += event.deltaY;
    }
  };

  useEffect(() => {
    const current = cardRef.current;

    if (current) {
      current.addEventListener("wheel", handleWheel, { passive: false });
    }

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`,
          options
        );

        if (!response.ok) {
          throw new Error(`TMDB Error: ${response.status}`);
        }

        const data = await response.json();
        setApiData(data.results || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      if (current) {
        current.removeEventListener("wheel", handleWheel);
      }
    };
  }, [category]);

  if (loading) {
    return (
      <div className="titlecard">
        <h2>{title}</h2>
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="titlecard">
        <h2>{title}</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="titlecard">
      <h2>{title}</h2>

      <div className="card-list" ref={cardRef}>
        {apiData.map((card) => (
          <Link
            to={`/player/${card.id}`}
            className="card"
            key={card.id}
          >
            <img
              src={
                card.backdrop_path
                  ? `https://image.tmdb.org/t/p/w500${card.backdrop_path}`
                  : "https://via.placeholder.com/500x281?text=No+Image"
              }
              alt={card.title || card.original_title}
            />

            <p>{card.title || card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Titlecard;