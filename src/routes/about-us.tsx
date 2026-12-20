import AboutUs from "../pages/AboutUs";

export function meta() {
  return [
    { title: "About GoRoamingo | Discover the People Behind the Journey" },
    {
      name: "description",
      content:
        "Meet the founding team behind GoRoamingo. Discover our story, mission and vision for creating more personal travel experiences across Kashmir.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://goroamingo.com/about-us",
    },
  ];
}

export default function AboutUsRoute() {
  return <AboutUs />;
}
