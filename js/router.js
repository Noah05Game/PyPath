/* PyPath — minimal hash router */

const Router = (() => {
  const routes = [];
  let notFoundHandler = () => {};

  function on(pattern, handler) {
    // pattern like "/lesson/:id" — convert to regex
    const paramNames = [];
    const regexStr = "^" + pattern.replace(/:[^/]+/g, (m) => {
      paramNames.push(m.slice(1));
      return "([^/]+)";
    }) + "$";
    routes.push({ regex: new RegExp(regexStr), paramNames, handler });
  }

  function notFound(handler) {
    notFoundHandler = handler;
  }

  function currentPath() {
    const hash = location.hash || "#/path";
    return hash.slice(1) || "/path";
  }

  function resolve() {
    const path = currentPath();
    for (const route of routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => { params[name] = decodeURIComponent(match[i + 1]); });
        route.handler(params);
        return;
      }
    }
    notFoundHandler();
  }

  function navigate(path) {
    if (location.hash === "#" + path) resolve();
    else location.hash = path;
  }

  function start() {
    window.addEventListener("hashchange", resolve);
    resolve();
  }

  return { on, notFound, navigate, start, currentPath };
})();
