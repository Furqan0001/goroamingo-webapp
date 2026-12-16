import PrivacyPolicy from "../pages/Legal/PrivacyPolicy";

export function meta() {
  return [
    { title: "Privacy Policy | GoRoamingo" },
    {
      name: "description",
      content:
        "Read GoRoamingo's Privacy Policy to understand how we collect, use and protect your personal information.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://goroamingo.com/privacy-policy",
    },
  ];
}

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicy />;
}
