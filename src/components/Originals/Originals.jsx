import { useEffect, useState } from "react";
import { getShows } from "../../services/tvmazeApi";
import "./Originals.css";

function Originals() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOriginals = async () => {
      try {
        const data = await getShows(1);

        const sorted = [...data]
          .filter((show) => show.image)
          .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));

        setShows(sorted.slice(0, 8));
      } catch (error) {
        console.error("Failed to load originals:", error);
      } finally {
        setLoading(false);
      }
    };

    loadOriginals();
  }, []);

  const getYear = (date) => {
    if (!date) return "N/A";

    return new Date(date).getFullYear();
  };

  const getGenres = (show) => {
    if (!show.genres?.length) {
      return "Drama";
    }

    return show.genres.slice(0, 2).join(" • ");
  };

  if (loading) {
    return (
      <section className="originals originals-loading" id="originals">
        <div className="originals-loader">
          <span></span>
          <p>LOADING ORIGINALS</p>
        </div>
      </section>
    );
  }

  if (!shows.length) {
    return null;
  }

  const featured = shows[0];
  const remainingShows = shows.slice(1);

  const featuredImage = featured.image?.original || featured.image?.medium;

  const featuredDescription =
    featured.summary
      ?.replace(/<[^>]*>/g, "")
      ?.trim()
      ?.slice(0, 220) ||
    "Discover an unforgettable story inside the Cineverse.";

  return (
    <section className="originals" id="originals">
      {/* =================================
          BACKGROUND
      ================================= */}

      <div className="originals-bg">
        <div className="originals-bg-glow"></div>

        <div className="originals-noise"></div>
      </div>

      {/* =================================
          HEADER
      ================================= */}

      <div className="originals-header">
        <div className="originals-heading">
          <div className="originals-eyebrow">
            <span></span>

            <p>CINEVERSE ORIGINALS</p>
          </div>

          <h2>
            STORIES
            <span>WORTH</span>
            <strong>REMEMBERING.</strong>
          </h2>
        </div>

        <div className="originals-intro">
          <p>
            Handpicked stories. Iconic characters. Worlds that stay with you
            long after the screen fades.
          </p>

          <span>04 / 05</span>
        </div>
      </div>

      {/* =================================
          FEATURED
      ================================= */}

      <div className="originals-featured">
        <div className="originals-featured-image">
          <img src={featuredImage} alt={featured.name} />

          <div className="originals-image-overlay"></div>
        </div>

        <div className="originals-featured-content">
          <div className="featured-label">
            <span></span>
            FEATURED ORIGINAL
          </div>

          <h3>{featured.name}</h3>

          <div className="featured-meta">
            <span>{getYear(featured.premiered)}</span>

            <i></i>

            <span>{getGenres(featured)}</span>

            <i></i>

            <span className="featured-rating">
              ★ {featured.rating?.average || "N/A"}
            </span>
          </div>

          <p>{featuredDescription}</p>

          <div className="featured-actions">
            <a href="#discover" className="originals-watch-button">
              <span>Explore Story</span>

              <span>↗</span>
            </a>

            <button className="originals-play-button">
              <span>▶</span>
              Watch Preview
            </button>
          </div>
        </div>

        <div className="featured-number">01</div>
      </div>

      {/* =================================
          HORIZONTAL CARDS
      ================================= */}

      <div className="originals-scroll-wrapper">
        <div className="originals-scroll">
          {remainingShows.map((show, index) => {
            const image = show.image?.original || show.image?.medium;

            return (
              <article className="original-card" key={show.id}>
                <div className="original-card-image">
                  <img src={image} alt={show.name} loading="lazy" />

                  <div className="original-card-overlay"></div>

                  <span className="original-card-number">
                    {String(index + 2).padStart(2, "0")}
                  </span>

                  <span className="original-card-play">▶</span>
                </div>

                <div className="original-card-info">
                  <div>
                    <h4>{show.name}</h4>

                    <p>
                      {getYear(show.premiered)} • {getGenres(show)}
                    </p>
                  </div>

                  <span className="card-rating">
                    ★ {show.rating?.average || "N/A"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* =================================
          BOTTOM LINE
      ================================= */}

      <div className="originals-bottom">
        <div className="originals-progress">
          <span></span>
        </div>

        <p>DRAG TO EXPLORE</p>
      </div>
    </section>
  );
}

export default Originals;
