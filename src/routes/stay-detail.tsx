import { useLoaderData, Link, useSearchParams } from "react-router";
import type { Route } from "./+types/stay-detail";
import { supabase } from "../lib/superbase";
import {
  MapPin,
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Users,
  Star,
  Check,
} from "lucide-react";
import "./stays.css";

type StayRoom = {
  name: string;
  description?: string | null;
  capacity?: number | null;
};
export async function loader({ params }: Route.LoaderArgs) {
  let stay;
  let error;

  if (import.meta.env.DEV) {
    const { supabaseAdmin } = await import(
      "../lib/supabase-admin.server"
    );

    const result = await supabaseAdmin
      .from("stays")
      .select("*")
      .eq("slug", params.slug)
      .single();

    stay = result.data;
    error = result.error;
  } else {
    const result = await supabase
      .from("stays")
      .select("*")
      .eq("slug", params.slug)
      .eq("published", true)
      .single();

    stay = result.data;
    error = result.error;
  }

  if (error || !stay) {
    console.error("Stay lookup failed:", error);
    throw new Response("Stay not found", { status: 404 });
  }

  const { data: reviews } = await supabase
    .from("stay_reviews")
    .select("*")
    .eq("stay_id", stay.id)
    .order("created_at", { ascending: false });

  return {
    stay,
    reviews: reviews ?? [],
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.stay) {
    return [{ title: "Stay not found | GoRoamingo" }];
  }

  const { stay } = data;
  const description =
    stay.description?.slice(0, 155) ||
    `Explore ${stay.name} in ${stay.destination}, Kashmir. Discover its facilities and enquire about your stay with GoRoamingo.`;

  return [
    {
      title: `${stay.name} in ${stay.destination} | GoRoamingo`,
    },
    {
      name: "description",
      content: description,
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `https://goroamingo.com/stays/${stay.slug}`,
    },
    {
      property: "og:title",
      content: `${stay.name} | GoRoamingo`,
    },
    {
      property: "og:description",
      content: description,
    },
    {
      property: "og:type",
      content: "website",
    },
    ...(stay.cover_image
      ? [{ property: "og:image", content: stay.cover_image }]
      : []),
  ];
}

export default function StayDetail() {
  const { stay, reviews } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();

  const requestedReturnTo = searchParams.get("from");
  const returnTo =
    requestedReturnTo === "/stays" ||
    requestedReturnTo?.startsWith("/stays?") ||
    requestedReturnTo?.startsWith("/stays#")
      ? requestedReturnTo
      : "/stays";

  const gallery = [
    stay.cover_image,
    ...(stay.gallery ?? []),
  ].filter(Boolean);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce(
          (total, review) => total + Number(review.rating),
          0,
        ) / reviews.length
      : null;

  return (
    <main className="stay-detail-page">
      <div className="stay-detail-container">
        <Link to={returnTo} className="stay-back-link">
          <ArrowLeft size={16} />
          Back to all stays
        </Link>

        <nav className="stay-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={returnTo}>Stays</Link>
          <span>/</span>
          <span>{stay.name}</span>
        </nav>

        <header className="stay-detail-heading">
          <div>
            <span className="stays-eyebrow">
              {stay.stay_type} IN {stay.destination}
            </span>
            <h1>{stay.name}</h1>
            <p>
              <MapPin size={16} />
              {stay.location}
            </p>
          </div>

          {averageRating !== null && (
            <div className="stay-rating">
              <div>
                <Star size={17} fill="currentColor" />
                <strong>{averageRating.toFixed(1)}</strong>
                <span>/ 5</span>
              </div>
              <small>
                Based on {reviews.length}{" "}
                {reviews.length === 1 ? "review" : "reviews"}
              </small>
            </div>
          )}
        </header>

        {gallery.length > 0 ? (
          <div className="stay-gallery">
            {gallery.slice(0, 5).map((image, index) => (
              <div
                className={`stay-gallery-image image-${index}`}
                key={`${image}-${index}`}
              >
                <img
                  src={image}
                  alt={`${stay.name} property photo ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="stay-detail-no-image">
            <BedDouble size={34} />
            <p>Property photos will be available soon.</p>
          </div>
        )}

        <div className="stay-detail-layout">
          <article className="stay-detail-main">
            <section className="stay-detail-section">
              <span className="stays-eyebrow">ABOUT THIS STAY</span>
              <h2>A place to feel at home.</h2>
              <p className="stay-description">{stay.description}</p>
            </section>

            {stay.amenities?.length > 0 && (
              <section className="stay-detail-section">
                <span className="stays-eyebrow">WHAT'S INCLUDED</span>
                <h2>Amenities & facilities</h2>

                <div className="stay-amenities">
                  {(stay.amenities as string[]).map((amenity) => (
                    <div className="stay-amenity" key={amenity}>
                      <Check size={16} />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {stay.room_types?.length > 0 && (
              <section className="stay-detail-section">
                <span className="stays-eyebrow">ACCOMMODATION</span>
                <h2>Rooms & spaces</h2>

                <div className="stay-rooms">
                 {(stay.room_types as StayRoom[]).map((room, index) => (
                    <div className="stay-room" key={room.name ?? index}>
                      <div className="stay-room-icon">
                        <BedDouble size={21} />
                      </div>
                      <div>
                        <h3>{room.name}</h3>
                        {room.description && <p>{room.description}</p>}
                        {room.capacity && (
                          <span>
                            <Users size={14} />
                            Up to {room.capacity} guests
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="stay-detail-section stay-location-section">
              <span className="stays-eyebrow">LOCATION</span>
              <h2>Find your way here.</h2>
              <p>
                <MapPin size={17} />
                {stay.location}, {stay.destination}, Kashmir
              </p>
            </section>

            <section className="stay-detail-section">
              <span className="stays-eyebrow">GUEST EXPERIENCES</span>
              <h2>Guest reviews</h2>

              {reviews.length > 0 ? (
                <div className="stay-reviews">
                  {reviews.map((review) => (
                    <article className="stay-review" key={review.id}>
                      <div className="stay-review-heading">
                        <strong>{review.guest_name}</strong>
                        <span>
                          <Star size={14} fill="currentColor" />
                          {review.rating} / 5
                        </span>
                      </div>
                      <p>{review.review_text}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="stay-no-reviews">
                  Guest reviews will appear here as they become available.
                </p>
              )}
            </section>
          </article>

          <aside className="stay-enquiry-card">
            <span className="stays-eyebrow">PLAN YOUR STAY</span>
            <h2>Make this your Kashmir getaway.</h2>

            {stay.starting_price ? (
              <div className="stay-price">
                <span>Starting from</span>
                <strong>
                  ₹{Number(stay.starting_price).toLocaleString("en-IN")}
                </strong>
                <small>per night</small>
              </div>
            ) : (
              <p className="stay-price-enquiry">
                Get availability and pricing for your travel dates.
              </p>
            )}

           <a
  href={`/?stay=${encodeURIComponent(stay.slug)}#contact-form`}
  className="stay-enquiry-button"
>
  Enquire about this stay
  <ArrowUpRight size={18} />
</a>

            <p className="stay-enquiry-note">
              Share your travel plans with us. Our team will help you with the
              next steps.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
