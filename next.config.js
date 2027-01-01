/** @type {import('next').NextConfig} */
module.exports = {
  async rewrites() {
    return [{ source: "/paul", destination: "/paul/index.html" }];
  },
};
