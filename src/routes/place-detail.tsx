
import PlaceDetail from "../pages/PlaceDetail";
import placeData from "../data/placeData";

export function meta({ params }: { params: { slug?: string } }) {
  const slug = params.slug ?? "";
  const place =
  slug in placeData
    ? placeData[slug as keyof typeof placeData]
    : undefined;

  return [
    {
      title: place
        ? `${place.name}, Kashmir – Places to Explore | GoRoamingo`
        : "Explore Kashmir | GoRoamingo",
    },
    {
      name: "description",
      content: place
        ? place.metaDescription || place.description
        : "Discover beautiful places and travel experiences across Kashmir with GoRoamingo.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `https://goroamingo.com/places/${slug}`,
    },
  ];
}

export default function PlaceDetailRoute() {
  return <PlaceDetail />;
}
