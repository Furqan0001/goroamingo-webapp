import PlaceDetail from "../pages/PlaceDetail";

const places: Record<string, string> = {
  srinagar: "Srinagar",
  gulmarg: "Gulmarg",
  pahalgam: "Pahalgam",
  sonamarg: "Sonamarg",
};

export function meta({ params }: { params: { slug?: string } }) {
  const place = places[params.slug ?? ""];

  return [
    {
      title: place
        ? `${place}, Kashmir – Places to Explore | GoRoamingo`
        : "Explore Kashmir | GoRoamingo",
    },
    {
      name: "description",
      content: place
        ? `Discover ${place}, Kashmir. Explore attractions, experiences and travel inspiration with GoRoamingo.`
        : "Discover beautiful places and travel experiences across Kashmir with GoRoamingo.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `https://goroamingo.com/places/${params.slug ?? ""}`,
    },
  ];
}

export default function PlaceDetailRoute() {
  return <PlaceDetail />;
}