// @ts-check
import { defineConfig } from "astro/config";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://birdly.lol",
  server: {
    host: true,
    port: 4321,
    allowedHosts: true,
  },
  prefetch: true,
  compressHTML: true,
  redirects: {
    "/photos": "/client-galleries",
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/photos"),
      serialize(item) {
        const url =
          item.url !== "https://birdly.lol/" ? item.url.replace(/\/$/, "") : item.url;
        const priority =
          url === "https://birdly.lol/"
            ? 1.0
            : url.endsWith("/pricing") || url.endsWith("/contact")
              ? 0.9
              : 0.8;
        const isHome = url === "https://birdly.lol/";
        return {
          ...item,
          url,
          changefreq: ChangeFreqEnum.WEEKLY,
          priority,
          lastmod: new Date().toISOString(),
          img: [
            {
              url: "https://birdly.lol/og-image.jpg",
              title: isHome
                ? "Birdly — Photographer & Videographer in Helsinki, Finland"
                : "Birdly photography & videography in Helsinki, Finland",
              caption: isHome
                ? "Budget photographer & videographer in Helsinki, Espoo & Vantaa — packages from €100."
                : "Event, portrait & promotional photography and videography by Birdly in Helsinki, Finland.",
              geoLocation: "Helsinki, Uusimaa, Finland",
            },
            ...(isHome
              ? [
                  {
                    url: "https://birdly.lol/favicon.png",
                    title: "Birdly logo",
                    caption: "Birdly — Grounded Pictures by Birdly!",
                  },
                ]
              : []),
          ],
        };
      },
    }),
  ],
});
