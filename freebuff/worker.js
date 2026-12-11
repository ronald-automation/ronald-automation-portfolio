// Static asset handler for the Freebuff Sites deploy. Serves the Vite build output as-is.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
