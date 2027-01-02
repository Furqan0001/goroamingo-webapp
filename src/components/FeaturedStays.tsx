import { Link } from "react-router";
import { MapPin, ArrowUpRight } from "lucide-react";
import "./FeaturedStays.css";

interface Stay {
  id: string;
  name: string;
  slug: string;
  location: string;
  destination: string;
  stay_type: string;
  description: string;
  cover_image: string | null;
}

export default function FeaturedStays({
  stays,
}: {
  stays: Stay[];
}) {
  if (!stays || stays.length === 0) return null;

  return (
    <section className="home-featured-stays">
      <div className="home-featured-stays-container">

        <div className="home-featured-stays-heading">
          <div>
            <span className="home-stays-eyebrow">
              THE GO ROAMINGO COLLECTION
            </span>

            <h2>Stay Somewhere Extraordinary.</h2>

            <p>
              Discover handpicked stays that make your Kashmir
              journey even more memorable.
            </p>
          </div>

          <Link
            to="/stays"
            className="home-stays-view-all"
          >
            View All Stays
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="home-featured-stays-grid">
          {stays.map((stay) => (
            <Link
              to={`/stays/${stay.slug}`}
              className="home-stay-card"
              key={stay.id}
            >
              <div className="home-stay-image">
                {stay.cover_image ? (
                  <img
                    src={stay.cover_image}
                    alt={`${stay.name} in ${stay.destination}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="home-stay-image-placeholder">
                    Photo coming soon
                  </div>
                )}

                <span className="home-stay-featured-label">
                  FEATURED STAY
                </span>
              </div>

              <div className="home-stay-info">
                <span className="home-stay-location">
                  <MapPin size={14} />
                  {stay.location} · {stay.stay_type}
                </span>

                <h3>{stay.name}</h3>

                <p>{stay.description}</p>

                <span className="home-stay-explore">
                  Explore Stay
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
