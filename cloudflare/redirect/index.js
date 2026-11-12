// Permanent redirect from the old workers.dev address to fangyuke.pages.dev,
// keeping the path and query (e.g. /projects/portfolio?x=1).
const TARGET = "https://fangyuke.pages.dev";

export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(TARGET + url.pathname + url.search, 301);
  },
};
