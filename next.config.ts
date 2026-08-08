import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  basePath: "/grid-therapy-next",
  output: "export",  // <=== enables static exports

  // Development only. Next blocks cross-origin requests to dev resources
  // (/_next/*) by default, so loading the dev server from a phone on the LAN
  // via http://<computer-ip>:3000 gets the HTML but none of the JavaScript.
  // These patterns cover the private address ranges a home router hands out;
  // narrow them to your machine's exact IP if you prefer.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
};

export default nextConfig;
