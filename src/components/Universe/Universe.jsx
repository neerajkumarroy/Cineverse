import { useEffect, useState } from "react";
import { getShows } from "../../services/tvmazeApi";

import "./Universe.css";

function Universe() {
  const [shows, setShows] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    async function loadUniverseShows() {
      try {
        const data = await getShows(0);

        const validShows = data
          .filter((show) => show?.image?.original || show?.image?.medium)
          .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
          .slice(0, 4);

        setShows(validShows);
      } catch (error) {
        console.error("Universe shows loading error:", error);
      }
    }

    loadUniverseShows();
  }, []);

  useEffect(() => {
    if (shows.length < 2) return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        current === shows.length - 1 ? 0 : current + 1,
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [shows.length]);

  const activeShow = shows[activeIndex];

  const image = activeShow?.image?.original || activeShow?.image?.medium;

  const year = activeShow?.premiered
    ? new Date(activeShow.premiered).getFullYear()
    : "—";

  const rating = activeShow?.rating?.average?.toFixed(1) || "—";

  const genre = activeShow?.genres?.[0] || "CINEMA";

  return (
    <section className="universe" id="universe">
      {/* =========================================
          BACKGROUND
      ========================================== */}

      <div className="universe-background">
        {image && (
          <img
            key={image}
            src={image}
            alt=""
            className="universe-background-image"
          />
        )}

        <div className="universe-background-overlay"></div>

        <div className="universe-background-glow"></div>

        <div className="universe-grid"></div>
      </div>

      {/* =========================================
          TOP LABEL
      ========================================== */}

      <div className="universe-top">
        <div className="universe-index">
          <span>03</span>
          <div></div>
          <span>THE UNIVERSE</span>
        </div>

        <div className="universe-status">
          <span></span>
          EXPLORE STORIES
        </div>
      </div>

      {/* =========================================
          MAIN
      ========================================== */}

      <div className="universe-container">
        {/* LEFT */}

        <div className="universe-content">
          <p className="universe-label">A WORLD OF STORIES</p>

          <h2 className="universe-title">
            EVERY STORY
            <br />
            <span>HAS A WORLD.</span>
          </h2>

          <p className="universe-text">
            Discover cinematic worlds built around unforgettable characters,
            powerful stories and moments that stay with you.
          </p>

          {/* FEATURE */}

          {activeShow && (
            <div className="universe-feature">
              <div className="universe-feature-line"></div>

              <div>
                <p>NOW EXPLORING</p>

                <h3>{activeShow.name}</h3>

                <div className="universe-meta">
                  <span>{year}</span>

                  <span>•</span>

                  <span>★ {rating}</span>

                  <span>•</span>

                  <span>{genre}</span>
                </div>
              </div>
            </div>
          )}

          {/* BUTTON */}

          <a href="#originals" className="universe-button">
            <span>EXPLORE STORIES</span>

            <b>↗</b>
          </a>
        </div>

        {/* RIGHT */}

        <div className="universe-visual">
          <div className="visual-frame">
            {image && (
              <img
                key={image}
                src={image}
                alt={activeShow?.name || "Cineverse"}
                className="visual-image"
              />
            )}

            <div className="visual-overlay"></div>

            <div className="visual-number">
              {String(activeIndex + 1).padStart(2, "0")}
            </div>

            <div className="visual-title">
              <span>CINEVERSE</span>
              <strong>UNIVERSE</strong>
            </div>
          </div>

          {/* SLIDER CONTROLS */}

          <div className="universe-controls">
            <div className="universe-progress">
              {shows.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === activeIndex ? "active" : ""}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${index + 1}`}
                >
                  <span></span>
                </button>
              ))}
            </div>

            <div className="universe-counter">
              <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>

              <span>/ {String(shows.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          BOTTOM
      ========================================== */}

      <div className="universe-bottom">
        <span>CURATED FOR THE CURIOUS</span>

        <div></div>

        <span>SCROLL TO CONTINUE</span>
      </div>
    </section>
  );
}

export default Universe;
