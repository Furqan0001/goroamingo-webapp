import TermsAndConditions from "../pages/Legal/TermsAndConditions";

export function meta() {
  return [
    { title: "Terms & Conditions | GoRoamingo" },
    {
      name: "description",
      content:
        "Read GoRoamingo's Terms and Conditions covering website use, travel enquiries, services and user responsibilities.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://goroamingo.com/terms-and-conditions",
    },
  ];
}

export default function TermsAndConditionsRoute() {
  return <TermsAndConditions />;
}
