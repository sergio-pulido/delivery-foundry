export const SESSION_COOKIE_NAME = "{{sessionCookieName}}";

export function getSessionCookie(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${SESSION_COOKIE_NAME}=`));

  return match ? match.split("=")[1] : null;
}
