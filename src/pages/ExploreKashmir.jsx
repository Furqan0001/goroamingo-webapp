
import React from "react";
import {
  ArrowRight,
  MapPin,
  Compass,
  Mountain,
  CalendarDays,
  Heart,
} from "lucide-react";

import "./ExploreKashmir.css";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";

function ExploreKashmir() {
  return (
    <main className="explore-kashmir">
  <SEO
    title="Explore Kashmir – Destinations, Seasons & Travel Guide"
    description="Explore Kashmir with GoRoamingo. Discover Srinagar, Gulmarg, Pahalgam, Sonamarg, hidden valleys, seasonal travel guides and local culture."
    path="/explore-kashmir"
    image="/images/seasons/spring.jpeg"
  />

      {/* Hero */}
      <section className="explore-hero">
        <div className="explore-hero-overlay" />

        <div className="explore-container explore-hero-content">
          <span className="explore-eyebrow">
            DISCOVER THE BEAUTY OF KASHMIR
          </span>

          <h1>
            Kashmir is more
            <br />
            than a destination.
          </h1>

          <p>
            Discover breathtaking places, hidden escapes,
            unforgettable experiences and the warmth of
            the people who call Kashmir home.
          </p>

          <a href="#discover-places" className="explore-hero-button">
            Start exploring
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="explore-hero-bottom">
          <span>THE VALLEY OF DREAMS</span>
          <span>34° N · 76° E</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="explore-intro">
        <div className="explore-container explore-intro-grid">
          <div>
            <span className="explore-section-label">
              A PLACE LIKE NO OTHER
            </span>

            <h2>
              Some places are visited.
              <br />
              Kashmir is experienced.
            </h2>
          </div>

          <p>
            From peaceful lakes and towering mountains to
            colourful gardens, traditional villages and
            unforgettable food, Kashmir offers something
            different to every traveller.

            Whether you seek adventure, quiet moments,
            culture or connection, there is a side of
            Kashmir waiting for you.
          </p>
        </div>
      </section>

      {/* Discover Places */}
      <section className="explore-places" id="discover-places">
        <div className="explore-container">

          <div className="explore-section-heading">
            <div>
              <span className="explore-section-label">
                PLACES TO DISCOVER
              </span>
              <h2>Find your kind of Kashmir.</h2>
            </div>

            <p>
              Explore famous landscapes and quieter corners
              that make every journey unique.
            </p>
          </div>

          <div className="explore-category-grid">

            <a href="#popular-places" className="explore-category-card">
              <Mountain size={25} />
              <h3>Popular destinations</h3>
              <p>Discover the places that make Kashmir famous.</p>
              <span>Explore places <ArrowRight size={16} /></span>
            </a>

            <a href="#offbeat-places" className="explore-category-card">
              <Compass size={25} />
              <h3>Offbeat escapes</h3>
              <p>Find peaceful valleys and lesser-known places.</p>
              <span>Find hidden gems <ArrowRight size={16} /></span>
            </a>

            <a href="#seasons" className="explore-category-card">
              <CalendarDays size={25} />
              <h3>Explore by season</h3>
              <p>Discover what Kashmir offers throughout the year.</p>
              <span>Choose your season <ArrowRight size={16} /></span>
            </a>

            <a href="#hospitality" className="explore-category-card">
              <Heart size={25} />
              <h3>People & hospitality</h3>
              <p>Discover the warmth and culture of Kashmir.</p>
              <span>Discover our culture <ArrowRight size={16} /></span>
            </a>

          </div>
        </div>
      </section>

      {/* More sections will be added here */}
      
{/* POPULAR DESTINATIONS */}
<section className="explore-popular" id="popular-places">
  <div className="explore-container">
    <div className="explore-section-heading">
      <div>
        <span className="explore-section-label">
          THE PLACES YOU CAN'T MISS
        </span>
        <h2>Meet the icons of Kashmir.</h2>
      </div>
      <p>
        From peaceful lakes to dramatic mountain landscapes,
        begin with the places that make Kashmir unforgettable.
      </p>
    </div>

    <div className="explore-destination-grid">
      <Link
  to="/places/srinagar"
  className="explore-destination-card destination-srinagar"
>
  <div className="destination-image" />

  <div className="destination-content">
    <span>THE HEART OF KASHMIR</span>
    <h3>Srinagar</h3>
    <p>
      Dal Lake, Mughal gardens, old city lanes and
      the timeless charm of houseboat life.
    </p>

    <div className="destination-meta">
      <span>LAKES · GARDENS · HERITAGE</span>
      <ArrowRight size={19} />
    </div>
  </div>
</Link>
      
      <Link
  to="/places/gulmarg"
  className="explore-destination-card destination-gulmarg"
>
        <div className="destination-image" />
        <div className="destination-content">
          <span>THE MEADOW OF FLOWERS</span>
          <h3>Gulmarg</h3>
          <p>
            Alpine meadows, mountain views, gondola rides
            and unforgettable winter adventures.
          </p>
          <div className="destination-meta">
            <span>MOUNTAINS · SNOW · ADVENTURE</span>
            <ArrowRight size={19} />
          </div>
        </div>
      </Link>

      <Link
  to="/places/pahalgam"
  className="explore-destination-card destination-pahalgam"
>
        <div className="destination-image" />
        <div className="destination-content">
          <span>WHERE NATURE SLOWS DOWN</span>
          <h3>Pahalgam</h3>
          <p>
            Pine forests, riverside walks, green valleys
            and peaceful mountain escapes.
          </p>
          <div className="destination-meta">
            <span>VALLEYS · RIVERS · NATURE</span>
            <ArrowRight size={19} />
          </div>
        </div>
      </Link>

     <Link
  to="/places/sonamarg"
  className="explore-destination-card destination-sonamarg"
>
        <div className="destination-image" />
        <div className="destination-content">
          <span>THE GOLDEN MEADOW</span>
          <h3>Sonamarg</h3>
          <p>
            Glaciers, alpine landscapes, mountain rivers
            and journeys into the high Himalayas.
          </p>
          <div className="destination-meta">
            <span>GLACIERS · RIVERS · MOUNTAINS</span>
            <ArrowRight size={19} />
          </div>
        </div>
      </Link>
    </div>
  </div>
</section>


   
{/* OFFBEAT ESCAPES */}
<section className="explore-offbeat" id="offbeat-places">
  <div className="explore-container">
    <div className="offbeat-heading">
      <div>
        <span className="explore-section-label">
          BEYOND THE USUAL
        </span>
        <h2>For those who love to wander further.</h2>
      </div>
      <p>
        Quiet meadows, untouched landscapes and little-known
        valleys. Discover another side of Kashmir, away from
        the familiar routes.
      </p>
    </div>

    <div className="offbeat-grid">
      <article className="offbeat-card offbeat-doodhpathri">
        <div className="offbeat-image" />
        <div className="offbeat-info">
          <span>THE VALLEY OF MILK</span>
          <h3>Doodhpathri</h3>
          <p>Rolling green meadows, flowing streams and peaceful mountain scenery.</p>
          <small>Budgam district</small>
        </div>
      </article>

      <article className="offbeat-card offbeat-yusmarg">
        <div className="offbeat-image" />
        <div className="offbeat-info">
          <span>MEADOWS & PINE FORESTS</span>
          <h3>Yusmarg</h3>
          <p>Quiet forest trails, open grasslands and beautiful mountain views.</p>
          <small>Budgam district</small>
        </div>
      </article>

      <article className="offbeat-card offbeat-aharbal">
        <div className="offbeat-image" />
        <div className="offbeat-info">
          <span>THE GREAT WATERFALL</span>
          <h3>Aharbal</h3>
          <p>A dramatic waterfall surrounded by forested mountains and rocky landscapes.</p>
          <small>Kulgam district</small>
        </div>
      </article>

      <article className="offbeat-card offbeat-daksum">
        <div className="offbeat-image" />
        <div className="offbeat-info">
          <span>HIDDEN IN THE WOODS</span>
          <h3>Daksum</h3>
          <p>Dense forests, fresh mountain air and scenic roads through the valley.</p>
          <small>Anantnag district</small>
        </div>
      </article>
    </div>

    <div className="offbeat-note">
      <MapPin size={18} />
      <p>
        Some remote destinations have seasonal road access,
        local restrictions or permit requirements. Always
        check current conditions before travelling.
      </p>
    </div>
  </div>
</section>


     
{/* KASHMIR BY SEASON */}
<section className="explore-seasons" id="seasons">
  <div className="explore-container">
    <div className="explore-section-heading">
      <div>
        <span className="explore-section-label">
          FOUR SEASONS, FOUR DIFFERENT WORLDS
        </span>
        <h2>When should you visit Kashmir?</h2>
      </div>
      <p>
        Every season brings a different charm. Choose the
        Kashmir you would love to experience.
      </p>
    </div>

    <div className="season-grid">
      <article className="season-card season-spring">
        <div className="season-image" />
        <div className="season-content">
          <span> MARCH – APRIL </span>
          <h3>Spring</h3>
          <p className="season-tagline">A valley coming back to life.</p>
          <p>
            Almond blossoms, colourful gardens and fresh
            greenery bring the valley to life.
          </p>
          <div className="season-details">
            <strong>Don't miss</strong>
            <span>Tulip Garden · Badamwari · Srinagar</span>
          </div>
        </div>
      </article>

      <article className="season-card season-summer">
        <div className="season-image" />
        <div className="season-content">
          <span> MAY – AUGUST </span>
          <h3>Summer</h3>
          <p className="season-tagline">Into the mountains.</p>
          <p>
            Explore green meadows, flowing rivers, mountain
            trails and beautiful high-altitude landscapes.
          </p>
          <div className="season-details">
            <strong>Don't miss</strong>
            <span>Gulmarg · Pahalgam · Sonamarg</span>
          </div>
        </div>
      </article>

      <article className="season-card season-autumn">
        <div className="season-image" />
        <div className="season-content">
          <span> SEPTEMBER – NOVEMBER </span>
          <h3>Autumn</h3>
          <p className="season-tagline">A landscape painted in gold.</p>
          <p>
            Chinar leaves turn golden, saffron fields bloom
            and the valley takes on warm autumn colours.
          </p>
          <div className="season-details">
            <strong>Don't miss</strong>
            <span>Srinagar · Pampore · Pahalgam</span>
          </div>
        </div>
      </article>

      <article className="season-card season-winter">
        <div className="season-image" />
        <div className="season-content">
          <span> DECEMBER – FEBRUARY </span>
          <h3>Winter</h3>
          <p className="season-tagline">A quieter, snow-covered Kashmir.</p>
          <p>
            Snowy mountain views, cosy stays, winter
            landscapes and snow adventures await.
          </p>
          <div className="season-details">
            <strong>Don't miss</strong>
            <span>Gulmarg · Srinagar · Pahalgam</span>
          </div>
        </div>
      </article>
    </div>

    <div className="season-footnote">
      <CalendarDays size={19} />
      <p>
        These are approximate seasonal windows, not fixed
        guarantees. Flowering, snowfall and road access vary
        each year depending on weather. Check local conditions
        before finalising your itinerary.
      </p>
    </div>
  </div>
</section>


      
{/* PEOPLE & HOSPITALITY */}
<section className="explore-hospitality" id="hospitality">
  <div className="explore-container">
    <div className="hospitality-heading">
      <span className="explore-section-label">
        MORE THAN PLACES & LANDSCAPES
      </span>
      <h2>The warmth that makes Kashmir feel like home.</h2>
      <p>
        A journey is remembered not only for the places you
        visit, but also for the people you meet along the way.
      </p>
    </div>

    <div className="hospitality-feature">
      <div className="hospitality-photo">
        <div className="hospitality-photo-caption">
          <span>A LITTLE TASTE OF KASHMIR</span>
          <h3>There's always time for a cup of kahwa.</h3>
        </div>
      </div>

      <div className="hospitality-stories">
        <article className="hospitality-story">
          <span className="hospitality-number">01</span>
          <div>
            <h3>Shared over a cup of kahwa</h3>
            <p>
              Discover traditional Kashmiri kahwa, warm
              conversations and the little moments that
              make a visit memorable.
            </p>
          </div>
        </article>

        <article className="hospitality-story">
          <span className="hospitality-number">02</span>
          <div>
            <h3>Stays with a personal touch</h3>
            <p>
              Experience family-run guesthouses, traditional
              homes and local hosts who help you discover
              everyday life in the valley.
            </p>
          </div>
        </article>

        <article className="hospitality-story">
          <span className="hospitality-number">03</span>
          <div>
            <h3>Stories told by local guides</h3>
            <p>
              Explore beyond the usual routes with people
              who know the landscapes, traditions and
              stories of their home.
            </p>
          </div>
        </article>

        <article className="hospitality-story">
          <span className="hospitality-number">04</span>
          <div>
            <h3>Culture in every detail</h3>
            <p>
              From local cuisine and handicrafts to music
              and traditional craftsmanship, discover
              the details that give Kashmir its character.
            </p>
          </div>
        </article>
      </div>
    </div>

    <div className="hospitality-quote">
      <Heart size={22} />
      <p>
        Come for the mountains. Leave with memories of
        the people, stories and moments along the way.
      </p>
    </div>
  </div>
</section>

{/* BUILD YOUR KASHMIR JOURNEY */}
<section className="explore-journey">
  <div className="explore-journey-overlay" />
  <div className="explore-container explore-journey-content">
    <span>YOUR KASHMIR STORY STARTS HERE</span>
    <h2>
      You've seen what Kashmir has to offer.
      <br />
      Now let's make it yours.
    </h2>
    <p>
      Tell us what you love — peaceful stays, mountain
      adventures, local food or hidden escapes. We'll help
      you bring it all together into a journey of your own.
    </p>
    <a href="/#build-your-trip" className="explore-journey-button">
      Build your Kashmir journey
      <ArrowRight size={18} />
    </a>
  </div>
</section>


    </main>
  );
}

export default ExploreKashmir;
