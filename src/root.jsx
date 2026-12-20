
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <meta name="robots" content="index, follow" />

       <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="GoRoamingo" />
        <meta
          property="og:image"
          content="https://goroamingo.com/logo.webp"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:image"
          content="https://goroamingo.com/logo.webp"
        />

        <Meta />
        <Links />
      </head>

      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
