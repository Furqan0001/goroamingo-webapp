import { useLoaderData } from "react-router";
import type { Route } from "./+types/home";

import { supabase } from "../lib/superbase";

import Hero from "../components/Hero";
import FeaturedStays from "../components/FeaturedStays";
import BuildYourTrip from "../components/BuildYourTrip";
import Contact from "../components/Contact";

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

export async function loader({}: Route.LoaderArgs) {
  const fields =
    "id, name, slug, location, destination, stay_type, description, cover_image";

  if (import.meta.env.DEV) {
    const { supabaseAdmin } = await import(
      "../lib/supabase-admin.server"
    );

    const { data: stays, error } = await supabaseAdmin
      .from("stays")
      .select(fields)
      .eq("category", "luxury")
      .eq("featured", true)
      .order("name")
      .limit(3);

    if (error) {
      console.error("Featured stays failed:", error);
      throw new Response("Unable to load featured stays", {
        status: 500,
      });
    }

    return { featuredStays: (stays ?? []) as Stay[] };
  }

  const { data: stays, error } = await supabase
    .from("stays")
    .select(fields)
    .eq("category", "luxury")
    .eq("featured", true)
    .eq("published", true)
    .order("name")
    .limit(3);

  if (error) {
    console.error("Featured stays failed:", error);
    throw new Response("Unable to load featured stays", {
      status: 500,
    });
  }

  return { featuredStays: (stays ?? []) as Stay[] };
}

export function meta() {
  return [
    { title: "Discover Kashmir, Experience It Differently | GoRoamingo" },
    {
      name: "description",
      content:
        "Discover Kashmir with GoRoamingo. Explore beautiful destinations, unique stays, mountain adventures, local food and culture. Plan a customised Kashmir trip with us.",
    },
    { tagName: "link", rel: "canonical", href: "https://goroamingo.com/" },
  ];
}

export default function Home() {
  const { featuredStays } = useLoaderData<typeof loader>();

  return (
    <>
      <Hero />
      <FeaturedStays stays={featuredStays} />
      <BuildYourTrip />
      <Contact />
    </>
  );
}