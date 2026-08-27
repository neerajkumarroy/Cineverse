import { useEffect, useMemo, useRef, useState } from "react";
import { getShows } from "../../services/tvmazeApi";

import "./Experience.css";

const FETCH_SIZE = 20;
const BACKDROP_SIZE = 4;

function Experience() {
  const sectionRef = useRef(null);

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("experience-active");
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // ==========================================
  // LOAD SHOWS (backdrop posters + film strip)
  // ==========================================

  useEffect(() => {
    async function loadShows() {
      try {
        const data = await getShows(0);

        if (!Array.isArray(data)) {
          throw new Error("Invalid TVmaze data");
        }

        const validShows = data
          .filter(
            (show) => show && (show.image?.medium || show.image?.original),
          )
          .filter(
            (show, index, self) =>
              index === self.findIndex((item) => item.id === show.id),
          )
          .slice(0, FETCH_SIZE);

        setShows(validShows);
      } catch (error) {
        console.error("Experience loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadShows();
  }, []);

  // ==========================================
  // SHOW DETAILS
  // ==========================================

  const getYear = (show) => {
    if (!show.premiered) return "N/A";

    return new Date(show.premiered).getFullYear();
  };

  const getRating = (show) => {
    return show.rating?.average?.toFixed(1) || "N/A";
  };

  // Front few shows drift behind the ticket, the rest feed the film strip
  const backdropShows = useMemo(() => shows.slice(0, BACKDROP_SIZE), [shows]);

  const stripShows = useMemo(() => {
    const rest = shows.slice(BACKDROP_SIZE);

    return rest.length ? rest : shows;
  }, [shows]);

  const track = useMemo(() => {
    if (!stripShows.length) return [];

    return [...stripShows, ...stripShows];
  }, [stripShows]);

  return (
    <section className="experience" id="experience" ref={sectionRef}>
      {/* =====================================
          BACKGROUND
      ====================================== */}

      <div className="experience-bg">
        <div className="experience-spotlight spotlight-a"></div>
        <div className="experience-spotlight spotlight-b"></div>
        <div className="experience-grid"></div>
      </div>

      {/* =====================================
          TOP NAV
      ====================================== */}

      <div className="experience-topbar">
        <div className="experience-section-label">
          <span className="label-line">
            <span></span>
          </span>
          <span>THE CINEVERSE EXPERIENCE</span>
        </div>

        <div className="experience-counter">
          05
          <span>/</span>
          05
        </div>
      </div>

      {/* =====================================
          HERO — TICKET STUB
      ====================================== */}

      <div className="experience-hero">
        {/* posters drifting behind the ticket */}

        <div className="hero-backdrop">
          {(loading
            ? Array.from({ length: BACKDROP_SIZE })
            : backdropShows
          ).map((show, i) =>
            loading ? (
              <div
                className="backdrop-poster backdrop-poster-skeleton"
                key={i}
              ></div>
            ) : (
              <div className="backdrop-poster" key={show.id}>
                <img
                  src={show.image?.medium || show.image?.original}
                  alt=""
                  loading="lazy"
                />
              </div>
            ),
          )}
        </div>

        {/* the ticket card itself */}

        <div className="hero-ticket">
          <div className="ticket-row">
            <span>ADMIT ONE</span>
            <span className="ticket-barcode"></span>
          </div>

          <div className="ticket-divider"></div>

          <div className="ticket-eyebrow">
            <span className="ticket-eyebrow-line"></span>
            <span>BEYOND THE SCREEN</span>
            <span className="ticket-eyebrow-line"></span>
          </div>

          <h2 className="ticket-title">
            CINEMA IS NOT
            <br />
            <span>JUST A SCREEN.</span>
          </h2>

          <p className="ticket-text">
            Cineverse transforms the way you discover stories. Every interaction
            is designed to feel cinematic — from the first scroll to the final
            frame.
          </p>

          <div className="ticket-actions">
            <a href="#home" className="ticket-cta">
              <span>Enter The Universe</span>
              <span className="cta-icon">↗</span>
            </a>
          </div>

          <div className="ticket-divider"></div>

          <div className="ticket-row ticket-row-small">
            <span>SEAT · ANY</span>
            <span>SCREEN · ALL</span>
            <span>VALID · FOREVER</span>
          </div>
        </div>
      </div>

      {/* =====================================
          FILM STRIP CAROUSEL
      ====================================== */}

      <div className="filmstrip-section">
        <div className="filmstrip-label">
          <span className="filmstrip-label-line"></span>
          <span>IN ROTATION</span>
        </div>

        <div className="filmstrip">
          {loading ? (
            <div className="filmstrip-track filmstrip-track-static">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="film-card film-card-skeleton" key={i}></div>
              ))}
            </div>
          ) : track.length > 0 ? (
            <div className="filmstrip-track">
              {track.map((show, i) => {
                const image = show.image?.medium || show.image?.original;
                const year = getYear(show);
                const rating = getRating(show);
                const genreText = show.genres?.[0] || "Drama";

                return (
                  <div className="film-card" key={`${show.id}-${i}`}>
                    <div className="film-card-image">
                      <img src={image} alt={show.name} loading="lazy" />
                      <div className="film-card-gradient"></div>
                    </div>

                    <span className="film-rating">★ {rating}</span>

                    <div className="film-meta">
                      <strong>{show.name}</strong>
                      <p>
                        {genreText} • {year}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="filmstrip-empty">
              REELS ARE STILL LOADING — CHECK BACK IN A MOMENT
            </div>
          )}
        </div>
      </div>

      {/* =====================================
          BOTTOM
      ====================================== */}

      <div className="experience-bottom">
        <div className="bottom-line">
          <span></span>
        </div>

        <p>EVERY FRAME HAS A STORY</p>

        <span>CINEVERSE</span>
      </div>
    </section>
  );
}

export default Experience;
