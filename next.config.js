/** @type {import('next').NextConfig} */
// const nextConfig = {}

// module.exports = nextConfig

module.exports = {
  images: {
    domains: [
      "www.youngpioneertours.com",
      "www.youngpioneertours.local",
      "scontent-fra3-2.cdninstagram.com",
      "scontent-vie1-1.cdninstagram.com",
      "scontent-fra5-1.cdninstagram.com",
      "scontent-fra5-2.cdninstagram.com",
      "young-pioneer-tour.local",
      "young-pioneer-tour.com",
      "youngpioneertours.com",
      "youngpioneertours.local",
      "youngpioneertours.com",
      "www.youngpoineertours.com",
      "www.youngpoineertours.local",
      "dev.youngpioneertours.com",
      "iwise2dev.youngpioneertours.com",
    ],
  },

  async redirects() {
    return [
      {
        source: "/landingPage/page",
        destination: "/app/landingPage/page",
        permanent: true,
      },
    ];
  },
};
