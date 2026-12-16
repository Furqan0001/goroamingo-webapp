import ExploreKashmir from "../pages/ExploreKashmir";

export function meta() {
  return [
    { title: "Explore Kashmir – Destinations, Seasons & Travel Guide | GoRoamingo" },
    {
      name: "description",
      content:
        "Explore Kashmir with GoRoamingo. Discover Srinagar, Gulmarg, Pahalgam, Sonamarg, hidden valleys, seasonal travel guides and local culture.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://goroamingo.com/explore-kashmir",
    },
  ];
}

export default function ExploreKashmirRoute() {
  return <ExploreKashmir />;
}
