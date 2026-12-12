// Preserve the portfolio shortcut without forwarding policy or seller-file requests.
export function onRequest({ request, next }) {
  const { hostname, pathname } = new URL(request.url);
  if (hostname === 'eklak.dev' && pathname === '/') {
    return Response.redirect('https://www.eklakdangaura.com.np/', 301);
  }
  return next();
}
