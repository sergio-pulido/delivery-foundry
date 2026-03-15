export function isAuthenticated(request: Request) {
  const cookie = request.headers.get("cookie");
  return Boolean(cookie);
}
