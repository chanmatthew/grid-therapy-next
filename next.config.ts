import type { NextConfig } from "next";

// The repository name, because the site is served from
// https://<user>.github.io/grid-therapy-next rather than a domain root.
const basePath = "/grid-therapy-next";

const nextConfig: NextConfig = {
  /* config options here */

  basePath,
  output: "export",  // <=== enables static exports

  // basePath only rewrites URLs Next itself manages (next/link, next/image,
  // /_next assets). Raw paths written by hand — the url(/graphics/*.svg) icons
  // in the inline styles — have to be prefixed themselves, so the value is
  // exposed to the client through app/basePath.ts.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  },

  // Development only. Next blocks cross-origin requests to dev resources
  // (/_next/*) by default, so loading the dev server from a phone on the LAN
  // via http://<computer-ip>:3000 gets the HTML but none of the JavaScript.
  // These patterns cover the private address ranges a home router hands out;
  // narrow them to your machine's exact IP if you prefer.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
};

export default nextConfig;
