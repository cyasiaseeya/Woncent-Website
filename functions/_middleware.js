// Keep the studio and product on one Pages deployment.
export function onRequest({request, env, next}) {
  const url = new URL(request.url)
  const paths = new Map([
    ['bside.woncentstudios.com', '/bside'],
    ['webitup.woncentstudios.com', '/web-it-up']
  ])
  const product = paths.get(url.hostname)
  if (!product) return next()
  if (url.pathname === '/privacy') return Response.redirect(new URL('/privacy/', url), 308)
  if (url.pathname === '/' || url.pathname === '/privacy/') {
    url.pathname = product + url.pathname
    return env.ASSETS.fetch(new Request(url, request))
  }
  if (url.pathname === product + '/' || url.pathname === product + '/privacy/') {
    url.pathname = url.pathname.slice(product.length)
    return Response.redirect(url, 302)
  }
  return next()
}
