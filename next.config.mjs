/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Les pages locales /dating/ sont les versions finales et détaillées.
      {
        source: "/blog/rencontres-adultes-montreal",
        destination: "/dating/montreal",
        permanent: true,
      },
      {
        source: "/blog/rencontres-adultes-quebec",
        destination: "/dating/quebec",
        permanent: true,
      },
      {
        source: "/blog/rencontres-adultes-laval",
        destination: "/dating/laval",
        permanent: true,
      },
      {
        source: "/blog/rencontres-adultes-gatineau",
        destination: "/dating/gatineau",
        permanent: true,
      },
      {
        source: "/blog/rencontres-adultes-sherbrooke",
        destination: "/dating/sherbrooke",
        permanent: true,
      },

      // Ces anciens classements font doublon avec les hubs actuels.
      {
        source: "/blog/top-5-webcams-quebec-2026",
        destination: "/comparatifs/meilleurs-sites-webcams-quebec",
        permanent: true,
      },
      {
        source: "/blog/top-5-ai-girlfriends-quebec-2026",
        destination: "/ai",
        permanent: true,
      },

      // Les fiches /offres/ sont les avis canoniques les plus complets.
      {
        source: "/blog/jerkmate-quebec",
        destination: "/offres/jerkmate",
        permanent: true,
      },
      {
        source: "/blog/livejasmin-quebec",
        destination: "/offres/livejasmin",
        permanent: true,
      },
      {
        source: "/blog/bongacams-quebec",
        destination: "/offres/bongacams",
        permanent: true,
      },
      {
        source: "/blog/hentai-heroes-avis-quebec",
        destination: "/offres/hentaiheroes",
        permanent: true,
      },
      {
        source: "/blog/comix-harem-avis-quebec",
        destination: "/offres/comixharem",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
