// vite.config.js
export default {
  server: {
    proxy: {
      "/images": "http://localhost:5000",
      "/notes": "http://localhost:5000",
    },
  },
};
