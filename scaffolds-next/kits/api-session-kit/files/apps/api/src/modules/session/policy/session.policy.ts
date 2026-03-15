import { getSessionFromRequest } from "@/modules/session/service/session.service";

export function hasSession(request: Request) {
  return getSessionFromRequest(request).exists;
}
