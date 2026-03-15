import { getSessionCookie } from "@/lib/session";

export function getSessionFromRequest(request: Request) {
  const sessionId = getSessionCookie(request);

  return {
    exists: Boolean(sessionId),
    sessionId,
  };
}
