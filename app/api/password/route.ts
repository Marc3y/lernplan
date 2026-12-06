import { db, authName, checkPw, changePw } from "@/lib/server/store";
import { json, readBody, handle, limited, clientIp } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export const POST = handle(async req => {
  const me = authName(req);
  if (!me) return json(401, { error: "Bitte anmelden" });
  if (limited("pw:" + clientIp(req), 8, 60000)) return json(429, { error: "Zu viele Versuche. Warte eine Minute." });
  const body = await readBody<{ old?: unknown; password?: unknown }>(req);
  const old = typeof body.old === "string" ? body.old : "";
  const pw = typeof body.password === "string" ? body.password : "";
  if (!checkPw(old, db.users[me])) return json(401, { error: "Das aktuelle Passwort stimmt nicht." });
  if (pw.length < 4 || pw.length > 100) return json(400, { error: "Das neue Passwort braucht mindestens 4 Zeichen." });
  changePw(me, pw);
  return json(200, { ok: true });
});
