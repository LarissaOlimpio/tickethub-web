import { useEffect } from "react";
import { useSession } from "../hooks/useSession";
import { useMe } from "../hooks/useSession";
import { updateUser } from "../lib/sessionStore";
export function AuthSessionSync() {
  const session = useSession();
  const query = useMe(Boolean(session));
  useEffect(() => {
    if (query.data) updateUser(query.data);
  }, [query.data]);
  return null;
}
