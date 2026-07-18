import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
    },
  };

  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        setLoading(true);
        setError("");

        console.log("Movie ID:", id);

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          options
        );

        console.log("Status:", response.status);

        const data = await response.json();
        console.log("TMDB Response:", data);

        if (!response.ok) {
          throw new Error(data.status_message || "Failed to fetch trailer.");
        }

        if (!data.results || data.results.length === 0) {
          throw new Error("No trailer available for this movie.");
        }

        const selectedTrailer =
          data.results.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official
          ) ||
          data.results.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          data.results.find((video) => video.site === "YouTube");

        if (!selectedTrailer) {
          throw new Error("No YouTube trailer found.");
        }

        setTrailer(selectedTrailer);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTrailer();
    } else {
      setLoading(false);
      setError("Invalid movie ID.");
    }
  }, [id]);

  if (loading) {
    return (
      <div className="player loading-screen">
        <h2>Loading Trailer...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="player loading-screen">
        <img
          src={back_arrow_icon}
          alt="Back"
          className="back-btn"
          onClick={() => navigate(-1)}
        />

        <h2>{error}</h2>

        <button onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="player">
      <img
        src={back_arrow_icon}
        alt="Back"
        className="back-btn"
        onClick={() => navigate(-1)}
      />

      <iframe
        width="90%"
        height="80%"
        src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
        title={trailer.name}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>

      <div className="player-info">
        <p>{trailer.published_at?.slice(0, 10)}</p>
        <p>{trailer.name}</p>
        <p>{trailer.type}</p>
      </div>
    </div>
  );
};
export default Player;