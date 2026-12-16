import Hero from "../components/Hero";
import Experiences from "../components/Experiences";
import BuildYourTrip from "../components/BuildYourTrip";
import About from "../components/About";
import Contact from "../components/Contact";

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
  return (
    <>
      <Hero />
      <Experiences />
      <BuildYourTrip />
      <About />
      <Contact />
    </>
  );
}
