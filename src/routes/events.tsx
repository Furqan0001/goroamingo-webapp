import Events from "../pages/Events";

export function meta() {
  return [
    { title: "Events in Kashmir | GoRoamingo" },
    {
      name: "description",
      content:
        "Discover events and special experiences in Kashmir with GoRoamingo. Plan memorable gatherings and celebrations in the valley.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://goroamingo.com/events",
    },
  ];
}

export default function EventsRoute() {
  return <Events />;
}
