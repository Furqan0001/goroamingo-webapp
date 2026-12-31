import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("explore-kashmir", "routes/explore-kashmir.tsx"),
  route("stays", "routes/stays.tsx"),
  route("stays/:slug", "routes/stay-detail.tsx"),
  route("experiences/:id", "routes/experience-detail.tsx"),
  route("places/:slug", "routes/place-detail.tsx"),
  route("events", "routes/events.tsx"),
  route("about-us", "routes/about-us.tsx"),
  route("privacy-policy", "routes/privacy-policy.tsx"),
  route("terms-and-conditions", "routes/terms-and-conditions.tsx"),
] satisfies RouteConfig;
