import { useEffect, useState } from "react";
import { getShows } from "../../services/tvmazeApi";

import "./Hero.css";

function Hero() {
  const [shows, setShows] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // ----------------------------------
  // LOAD TVMAZE SHOWS
  // ----------------------------------

  useEffect(() => {
    async function loadShows() {
      try {
        const data = await getShows(0);

        if (!Array.isArray(data)) {
          throw new Error("Invalid TVmaze response");
        }

        // Only shows having images
        const validShows = data
          .filter((show) => show?.image?.original || show?.image?.medium)
          .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
          .slice(0, 5);

        setShows(validShows);

        console.log("Cineverse Hero Shows:", validShows);
      } catch (error) {
        console.error("Failed to load Hero shows:", error);
      } finally {
        setLoading(false);
      }
    }

    loadShows();
  }, []);

  // ----------------------------------
  // AUTO SLIDER
  // ----------------------------------

  useEffect(() => {
    if (shows.length < 2) return;

    const slider = setInterval(() => {
      setActiveIndex((current) =>
        current === shows.length - 1 ? 0 : current + 1,
      );
    }, 5000);

    return () => clearInterval(slider);
  }, [shows.length]);

  // ----------------------------------
  // PREVIOUS
  // ----------------------------------

  const handlePrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? shows.length - 1 : current - 1,
    );
  };

  // ----------------------------------
  // NEXT
  // ----------------------------------

  const handleNext = () => {
    setActiveIndex((current) =>
      current === shows.length - 1 ? 0 : current + 1,
    );
  };

  // ----------------------------------
  // LOADING
  // ----------------------------------

  if (loading) {
    return (
      <section className="hero hero-loading" id="home">
        <div className="hero-loader">
          <div className="hero-loader-circle"></div>

          <p>ENTERING CINEVERSE</p>
        </div>
      </section>
    );
  }

  // ----------------------------------
  // ERROR / NO DATA
  // ----------------------------------

  if (!shows.length) {
    return (
      <section className="hero hero-error" id="home">
        <div>
          <h2>Unable to load Cineverse</h2>

          <p>Please check your TVmaze API connection.</p>
        </div>
      </section>
    );
  }

  const activeShow = shows[activeIndex];

  // ----------------------------------
  // SHOW DATA
  // ----------------------------------

  const image = activeShow.image?.original || activeShow.image?.medium;

  const rating = activeShow.rating?.average || "N/A";

  const year = activeShow.premiered
    ? new Date(activeShow.premiered).getFullYear()
    : "N/A";

  const genres = activeShow.genres?.slice(0, 2).join(", ") || "Drama";

  const description =
    activeShow.summary?.replace(/<[^>]*>/g, "")?.trim() ||
    "Discover unforgettable stories, iconic characters and extraordinary worlds.";

  return (
    <section className="hero" id="home">
      {/* =================================
          BACKGROUND
      ================================= */}

      <div className="hero-bg">
        {shows.map((show, index) => {
          const bgImage = show.image?.original || show.image?.medium;

          return (
            <img
              key={show.id}
              src={bgImage}
              alt=""
              className={`hero-bg-image ${
                index === activeIndex ? "active" : ""
              }`}
            />
          );
        })}

        <div className="hero-bg-dark"></div>

        <div className="hero-bg-left"></div>

        <div className="hero-bg-bottom"></div>

        <div className="hero-bg-noise"></div>
      </div>

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <div className="hero-wrapper">
        {/* LEFT CONTENT */}

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span></span>

            <p>CINEVERSE ORIGINAL EXPERIENCE</p>
          </div>

          <h1 className="hero-title">
            ENTER A WORLD
            <br />
            <span>BEYOND CINEMA.</span>
          </h1>

          <div className="hero-description">
            Step into unforgettable stories, iconic characters and limitless
            adventures.
          </div>

          {/* BUTTONS */}

          <div className="hero-actions">
            <a href="#discover" className="hero-explore-button">
              <span>Explore Universe</span>

              <span className="hero-arrow">↗</span>
            </a>

            <button className="hero-trailer-button" type="button">
              <span className="play-circle">▶</span>

              <span>Watch Trailer</span>
            </button>
          </div>

          {/* FEATURED SHOW */}

          <div className="hero-featured">
            <span className="featured-label">FEATURED</span>

            <h2>{activeShow.name}</h2>

            <div className="featured-meta">
              <span>{year}</span>

              <span className="meta-dot">•</span>

              <span className="rating">★ {rating}</span>

              <span className="meta-dot">•</span>

              <span>{genres}</span>
            </div>
          </div>
        </div>

        {/* =================================
            RIGHT SHOW CARDS
        ================================= */}

        <div className="hero-shows">
          {shows.map((show, index) => {
            if (index === activeIndex) {
              return null;
            }

            const cardImage = show.image?.original || show.image?.medium;

            const cardYear = show.premiered
              ? new Date(show.premiered).getFullYear()
              : "";

            const cardGenres = show.genres?.slice(0, 2).join(", ") || "Drama";

            return (
              <button
                type="button"
                key={show.id}
                className="show-card"
                onClick={() => setActiveIndex(index)}
              >
                <img src={cardImage} alt={show.name} />

                <div className="show-card-overlay"></div>

                <div className="show-card-content">
                  <h3>{show.name}</h3>

                  <div className="show-card-meta">
                    <span>{cardYear}</span>

                    <span>★ {show.rating?.average || "N/A"}</span>
                  </div>

                  <p>{cardGenres}</p>
                </div>

                <div className="show-card-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================
          ARROWS
      ================================= */}

      <button
        type="button"
        className="hero-slider-button hero-prev"
        onClick={handlePrevious}
        aria-label="Previous show"
      >
        <span>‹</span>
      </button>

      <button
        type="button"
        className="hero-slider-button hero-next"
        onClick={handleNext}
        aria-label="Next show"
      >
        <span>›</span>
      </button>

      {/* =================================
          BOTTOM
      ================================= */}

      <div className="hero-bottom">
        {/* SLIDE COUNTER */}

        <div className="hero-counter">
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>

          <span>/ {String(shows.length).padStart(2, "0")}</span>
        </div>

        {/* PROGRESS */}

        <div className="hero-progress">
          <span
            style={{
              width: `${((activeIndex + 1) / shows.length) * 100}%`,
            }}
          ></span>
        </div>

        {/* SCROLL */}

        <div className="hero-scroll">
          <div className="scroll-mouse">
            <span></span>
          </div>

          <p>SCROLL TO EXPLORE</p>
        </div>

        {/* SOCIAL */}

        <div className="hero-social">
          <a href="#facebook">f</a>

          <a href="#instagram">◎</a>

          <a href="#twitter">𝕏</a>

          <a href="#youtube">▶</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
