export function isRequestOriginAllowed(request, origin, allowedOrigins) {
  if (!origin || allowedOrigins.includes(origin)) return true;

  // A frontend and API served by the same deployment should remain same-origin
  // even when CLIENT_URL was left at its local-development default.
  const requestOrigin = `${request.protocol}://${request.get("host")}`;
  return origin === requestOrigin;
}
