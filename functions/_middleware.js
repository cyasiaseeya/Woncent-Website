// Keep the studio and product on one Pages deployment.
export function onRequest({request, env, next}) {
  const url = new URL(request.url)
  if (url.hostname !== 'bside.woncentstudios.com') return next()
  if (url.pathname === '/privacy') return Response.redirect(new URL('/privacy/', url), 308)
  if (url.pathname === '/' || url.pathname === '/privacy/') {
    url.pathname = '/bside' + url.pathname
    return env.ASSETS.fetch(new Request(url, request))
  }
  if (url.pathname === '/bside/' || url.pathname === '/bside/privacy/') {
    url.pathname = url.pathname.slice('/bside'.length)
    return Response.redirect(url, 302)
  }
  return next()
}
