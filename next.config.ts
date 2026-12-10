import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  redirects: () => [
    { source: "/program", destination: "/#program", permanent: false },
  ],
};

export default config;
