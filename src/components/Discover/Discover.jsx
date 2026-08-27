import { useEffect, useMemo, useState } from "react";
import { getShows } from "../../services/tvmazeApi";

import "./Discover.css";

function Discover() {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [loading, setLoading] = useState(true);

  // Selected movie/show
  const [selectedShow, setSelectedShow] = useState(null);

  // ==========================================
  // LOAD SHOWS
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
            (show) => show && (show.image?.original || show.image?.medium),
          )
          .filter(
            (show, index, self) =>
              index === self.findIndex((item) => item.id === show.id),
          );

        setShows(validShows);

        console.log("Discover Shows:", validShows);
      } catch (error) {
        console.error("Discover loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadShows();
  }, []);

  // ==========================================
  // CLOSE MODAL WITH ESC
  // ==========================================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedShow(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // ==========================================
  // PREVENT BODY SCROLL WHEN MODAL OPEN
  // ==========================================

  useEffect(() => {
    if (selectedShow) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedShow]);

  // ==========================================
  // GENRES
  // ==========================================

  const genres = useMemo(() => {
    const genreSet = new Set();

    shows.forEach((show) => {
      show.genres?.forEach((genre) => {
        genreSet.add(genre);
      });
    });

    return ["All", ...Array.from(genreSet).slice(0, 7)];
  }, [shows]);

  // ==========================================
  // FILTER SHOWS
  // ==========================================

  const filteredShows = useMemo(() => {
    return shows.filter((show) => {
      const matchesSearch = show.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesGenre =
        activeGenre === "All" || show.genres?.includes(activeGenre);

      return matchesSearch && matchesGenre;
    });
  }, [shows, searchTerm, activeGenre]);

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

  const cleanDescription = (show) => {
    return (
      show.summary?.replace(/<[^>]*>/g, "")?.trim() ||
      "Discover an unforgettable story filled with extraordinary characters and cinematic moments."
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="discover discover-loading" id="discover">
        <div className="discover-loader">
          <div className="discover-loader-circle"></div>

          <p>DISCOVERING THE UNIVERSE</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="discover" id="discover">
        {/* =====================================
            HEADER
        ===================================== */}

        <div className="discover-header">
          <div className="discover-heading">
            <div className="discover-eyebrow">
              <span></span>

              <p>EXPLORE THE COLLECTION</p>
            </div>

            <h2>
              Discover
              <br />
              <span>Your Next Story.</span>
            </h2>

            <p className="discover-intro">
              Explore a universe of unforgettable shows, extraordinary
              characters and stories worth getting lost in.
            </p>
          </div>

          {/* SEARCH */}

          <div className="discover-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="text"
              placeholder="Search shows..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                type="button"
                className="discover-clear"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* =====================================
            FILTERS
        ===================================== */}

        <div className="discover-toolbar">
          <div className="discover-filters">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={activeGenre === genre ? "active" : ""}
                onClick={() => setActiveGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>

          <div className="discover-count">
            <span>SHOWS</span>

            <strong>{filteredShows.length.toString().padStart(2, "0")}</strong>
          </div>
        </div>

        {/* =====================================
            SHOW GRID
        ===================================== */}

        {filteredShows.length > 0 ? (
          <div className="discover-grid">
            {filteredShows.slice(0, 24).map((show, index) => {
              const image = show.image?.original || show.image?.medium;

              const year = getYear(show);

              const rating = getRating(show);

              const genreText = show.genres?.slice(0, 2).join(" • ") || "Drama";

              return (
                <article
                  className="discover-card"
                  key={show.id}
                  style={{
                    "--card-delay": `${index * 0.04}s`,
                  }}
                  onClick={() => setSelectedShow(show)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      setSelectedShow(show);
                    }
                  }}
                  tabIndex="0"
                  role="button"
                  aria-label={`View ${show.name}`}
                >
                  {/* IMAGE */}

                  <div className="discover-card-image">
                    <img
                      src={image}
                      alt={show.name}
                      loading={index > 5 ? "lazy" : "eager"}
                    />

                    <div className="discover-card-gradient"></div>

                    {/* NUMBER */}

                    <span className="discover-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* RATING */}

                    <span className="discover-rating">
                      <span>★</span>
                      {rating}
                    </span>

                    {/* PLAY */}

                    <span className="discover-play">
                      <span>▶</span>
                    </span>
                  </div>

                  {/* CONTENT */}

                  <div className="discover-card-info">
                    <h3>{show.name}</h3>

                    <div className="discover-card-meta">
                      <span>{year}</span>

                      <i></i>

                      <span>{genreText}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* ===================================
             EMPTY STATE
          =================================== */

          <div className="discover-empty">
            <div className="empty-icon">◌</div>

            <h3>No Stories Found</h3>

            <p>We couldn't find anything matching your search.</p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveGenre("All");
              }}
            >
              Reset Discovery
            </button>
          </div>
        )}

        {/* =====================================
            BOTTOM
        ===================================== */}

        <div className="discover-footer">
          <div className="discover-line"></div>

          <p>SHOWING THE BEST OF CINEVERSE</p>

          <div className="discover-line"></div>
        </div>
      </section>

      {/* ==========================================
          SHOW DETAILS MODAL
      ========================================== */}

      {selectedShow && (
        <div className="show-modal" onClick={() => setSelectedShow(null)}>
          <div
            className="show-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            {/* CLOSE */}

            <button
              type="button"
              className="show-modal-close"
              onClick={() => setSelectedShow(null)}
              aria-label="Close show details"
            >
              ×
            </button>

            {/* IMAGE */}

            <div className="show-modal-image">
              <img
                src={selectedShow.image?.original || selectedShow.image?.medium}
                alt={selectedShow.name}
              />

              <div className="show-modal-image-overlay"></div>
            </div>

            {/* DETAILS */}

            <div className="show-modal-details">
              <span className="show-modal-label">CINEVERSE FEATURE</span>

              <h2>{selectedShow.name}</h2>

              <div className="show-modal-meta">
                <span>{getYear(selectedShow)}</span>

                <i></i>

                <span>★ {getRating(selectedShow)}</span>

                <i></i>

                <span>{selectedShow.runtime || "N/A"} MIN</span>
              </div>

              {/* GENRES */}

              <div className="show-modal-genres">
                {selectedShow.genres?.map((genre) => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>

              {/* DESCRIPTION */}

              <p className="show-modal-description">
                {cleanDescription(selectedShow)}
              </p>

              {/* ACTIONS */}

              <div className="show-modal-actions">
                <button
                  type="button"
                  className="show-modal-watch"
                  onClick={() => {
                    console.log("Selected Show:", selectedShow);
                  }}
                >
                  <span>▶</span>
                  Watch Now
                </button>

                <button
                  type="button"
                  className="show-modal-more"
                  onClick={() => {
                    console.log("TVmaze Show ID:", selectedShow.id);
                  }}
                >
                  More Info
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Discover;
