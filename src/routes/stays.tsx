

import { useLoaderData, Link, useSearchParams } from "react-router";
import type { MetaFunction } from "react-router";
import type { Route } from "./+types/stays";
import { supabase } from "../lib/superbase";
import { MapPin, ArrowUpRight, BedDouble } from "lucide-react";
import "./stays.css";

interface Stay {
  id: string;
  name: string;
  slug: string;
  location: string;
  destination: string;
  stay_type: string;
  description: string;
  cover_image: string | null;
  featured: boolean | null;
  starting_price: number | string | null;
  currency: string | null;
  category: string;
}

const DESTINATIONS = [
  "Srinagar",
  "Gulmarg",
  "Pahalgam",
  "Sonamarg",
];

export async function loader({}: Route.LoaderArgs) {
  let query = supabase
    .from("stays")
    .select("id, name, slug, location, destination, stay_type, description, cover_image, featured, starting_price, currency, category")
    .eq("category", "luxury")
    .order("featured", { ascending: false });

  if (import.meta.env.DEV) {
    const { supabaseAdmin } = await import(
      "../lib/supabase-admin.server"
    );

    const { data: stays, error } = await supabaseAdmin
      .from("stays")
      .select("id, name, slug, location, destination, stay_type, description, cover_image, featured, starting_price, currency, category")
      .eq("category", "luxury")
      .order("featured", { ascending: false });

    if (error) {
      console.error("Stays listing failed:", error);
      throw new Response("Unable to load stays", { status: 500 });
    }

    return { stays: (stays ?? []) as Stay[] };
  }

  const { data: stays, error } = await query.eq("published", true);

  if (error) {
    console.error("Stays listing failed:", error);
    throw new Response("Unable to load stays", { status: 500 });
  }

  return { stays: (stays ?? []) as Stay[] };
}

export const meta: MetaFunction = () => [
  { title: "Luxury Stays in Kashmir | GoRoamingo" },
  {
    name: "description",
    content:
      "Discover handpicked luxury hotels, resorts, houseboats and private retreats across Srinagar, Gulmarg, Pahalgam and Sonamarg.",
  },
  {
    tagName: "link",
    rel: "canonical",
    href: "https://goroamingo.com/stays",
  },
  {
    property: "og:title",
    content: "Luxury Stays in Kashmir | GoRoamingo",
  },
  {
    property: "og:description",
    content: "Explore exceptional luxury stays across Kashmir.",
  },
  {
    property: "og:url",
    content: "https://goroamingo.com/stays",
  },
];

function StayCard({ stay, returnTo }: { stay: Stay; returnTo: string }) {
  const hasPrice =
    stay.starting_price !== null &&
    stay.starting_price !== undefined &&
    stay.starting_price !== "";

  const currencySymbol =
    stay.currency === "INR" || !stay.currency
      ? "₹"
      : `${stay.currency} `;

  return (
    <Link
      to={`/stays/${stay.slug}?from=${encodeURIComponent(returnTo)}`}
      className="stay-card"
    >
      <div className="stay-card-image">
        {stay.cover_image ? (
          <img
            src={stay.cover_image}
            alt={`${stay.name} in ${stay.destination}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="stay-image-placeholder">
            <BedDouble size={30} />
            <span>Photos coming soon</span>
          </div>
        )}

        {stay.featured && (
          <span className="stay-featured">Featured stay</span>
        )}
      </div>

      <div className="stay-card-info">
        <div className="stay-card-meta">
          <span className="stay-card-location">
            <MapPin size={14} />
            {stay.location}, {stay.destination}
          </span>

          <span className="stay-card-type">{stay.stay_type}</span>
        </div>

        <h3>{stay.name}</h3>

        <p>{stay.description}</p>

        <div className="stay-card-bottom">
          <div className="stay-card-price">
            {hasPrice ? (
              <>
                <strong>
                  {currencySymbol}
                  {Number(stay.starting_price).toLocaleString("en-IN")}
                </strong>
                <span> / night</span>
              </>
            ) : (
              <strong>Price on enquiry</strong>
            )}
          </div>

          <span className="stay-card-link">
            View stay <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Stays() {
  const { stays } = useLoaderData<typeof loader>();

  const [searchParams, setSearchParams] = useSearchParams();

  const destination =
    searchParams.get("destination") || "All Destinations";
  const stayType =
    searchParams.get("stayType") || "All Stays";

  const updateFilters = (nextDestination: string, nextStayType: string) => {
    const params = new URLSearchParams();

    if (nextDestination !== "All Destinations") {
      params.set("destination", nextDestination);
    }

    if (nextStayType !== "All Stays") {
      params.set("stayType", nextStayType);
    }

    setSearchParams(params, { replace: true });
  };

  const availableDestinations = [
    ...new Set(stays.map((stay) => stay.destination).filter(Boolean)),
  ];

  const destinations = [
    ...DESTINATIONS,
    ...availableDestinations.filter(
      (item) => !DESTINATIONS.includes(item),
    ),
  ];

  const types = [
    ...new Set(stays.map((stay) => stay.stay_type).filter(Boolean)),
  ].sort();

  const filteredStays = stays.filter(
    (stay) =>
      (destination === "All Destinations" ||
        stay.destination === destination) &&
      (stayType === "All Stays" ||
        stay.stay_type === stayType),
  );

  const featuredStays = filteredStays.filter(
    (stay) => stay.featured,
  );

  const visibleDestinations =
    destination === "All Destinations"
      ? destinations
      : [destination];

  const getDestinationId = (name: string) =>
    `destination-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const getReturnTo = (stay: Stay) => {
    const params = new URLSearchParams();

    if (destination !== "All Destinations") {
      params.set("destination", destination);
    }

    if (stayType !== "All Stays") {
      params.set("stayType", stayType);
    }

    const query = params.toString();

    return `/stays${query ? `?${query}` : ""}#${getDestinationId(stay.destination)}`;
  };

  return (
    <main className="stays-page">
      {/* HERO */}
      <section className="stays-hero">
        <div className="stays-hero-content">
          <span className="stays-eyebrow">THE LUXURY COLLECTION</span>

          <h1>Exceptional stays. Unforgettable Kashmir.</h1>

          <p>
            Discover handpicked luxury hotels, mountain resorts,
            heritage properties and private retreats across Kashmir.
          </p>
        </div>
      </section>

      {/* DIRECTORY */}
      <section className="stays-content">
        <div className="stays-heading">
          <div>
            <span className="stays-eyebrow">THE GO ROAMINGO COLLECTION</span>
            <h2>Luxury stays in Kashmir</h2>
            <p>
              Exceptional places to stay, selected for your journey.
            </p>
          </div>

          <span className="stays-count">
            {filteredStays.length}{" "}
            {filteredStays.length === 1 ? "stay" : "stays"}
          </span>
        </div>

        {/* FILTERS */}
        <div className="stays-filters">
          <label>
            <span>Destination</span>

            <select
              value={destination}
              onChange={(event) => updateFilters(event.target.value, stayType)}
            >
              <option value="All Destinations">All Destinations</option>

              {destinations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Accommodation</span>

            <select
              value={stayType}
              onChange={(event) => updateFilters(destination, event.target.value)}
            >
              <option value="All Stays">All Stays</option>

              {types.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* DESTINATION NAVIGATION */}
        <nav className="stays-destination-nav" aria-label="Destinations">
          {visibleDestinations.map((item) => (
            <a href={`#${getDestinationId(item)}`} key={item}>
              {item}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>

        {/* FEATURED PROPERTIES */}
        {featuredStays.length > 0 && (
          <section className="stays-featured-section">
            <div className="stay-section-heading">
              <div>
                <span className="stays-eyebrow">
                  HANDPICKED FOR YOU
                </span>
                <h2>Featured luxury stays</h2>
              </div>
            </div>

            <div className="stays-grid">
              {featuredStays.map((stay) => (
                <StayCard key={stay.id} stay={stay} returnTo={getReturnTo(stay)} />
              ))}
            </div>
          </section>
        )}

        {/* DESTINATION GROUPS */}
        {filteredStays.length > 0 ? (
          <div className="stays-destinations">
            {visibleDestinations.map((item) => {
              const destinationStays = filteredStays.filter(
                (stay) => stay.destination === item,
              );

              return (
                <section
                  className="stay-destination-section"
                  id={getDestinationId(item)}
                  key={item}
                >
                  <div className="stay-section-heading">
                    <div>
                      <span className="stays-eyebrow">
                        LUXURY COLLECTION
                      </span>

                      <h2>{item}</h2>

                      <p>
                        Discover exceptional luxury stays in {item}.
                      </p>
                    </div>

                    <span className="stays-count">
                      {destinationStays.length}{" "}
                      {destinationStays.length === 1
                        ? "property"
                        : "properties"}
                    </span>
                  </div>

                  {destinationStays.length > 0 ? (
                    <div className="stays-grid">
                      {destinationStays.map((stay) => (
                        <StayCard key={stay.id} stay={stay} returnTo={getReturnTo(stay)} />
                      ))}
                    </div>
                  ) : (
                    <div className="stay-destination-empty">
                      <BedDouble size={27} />

                      <div>
                        <h3>More luxury stays coming to {item}</h3>
                        <p>
                          We're curating exceptional properties for this
                          destination.
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        ) : (
          <div className="stays-empty">
            <BedDouble size={36} />
            <h3>We're curating your luxury collection</h3>
            <p>
              No luxury properties have been published yet.
              Check back as we add more handpicked stays.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
