import ExperienceDetail from "../pages/ExperienceDetail";

export function meta({ params }: { params: { id?: string } }) {
  const names: Record<string, string> = {
    travel: "Travel & Exploration",
    stays: "Stays & Accommodation",
    adventure: "Adventure & Activities",
    food: "Food & Cuisine",
    culture: "Culture & Heritage",
  };

  const name = names[params.id ?? ""];

  return [
    {
      title: name
        ? `${name} in Kashmir | GoRoamingo`
        : "Kashmir Experiences | GoRoamingo",
    },
    {
      name: "description",
      content: name
        ? `Discover ${name.toLowerCase()} experiences in Kashmir with GoRoamingo.`
        : "Explore unique travel experiences across Kashmir with GoRoamingo.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `https://goroamingo.com/experiences/${params.id ?? ""}`,
    },
  ];
}

export default function ExperienceDetailRoute() {
  return <ExperienceDetail />;
}