import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nova Dentica Warszawa",
    short_name: "Nova Dentica",
    description: "Premium klinika stomatologiczna w Warszawie",
    start_url: "/pl",
    display: "standalone",
    background_color: "#f7fcff",
    theme_color: "#083344",
  };
}
