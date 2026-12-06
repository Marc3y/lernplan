import { db, authName, isAdmin, findUser, renameUser, deleteUser, NAME_RE } from "@/lib/server/store";
import { json, readBody, handle } from "@/lib/server/http";

export const dynamic = "force-dynamic";

function list() {
  return Object.entries(db.users).map(([name, u]) => ({
    name,
    created: u.created || 0,
    admin: !!u.admin,
    aliases: u.aliases || [],
    ts: db.state[name]?.ts || 0,
    sessions: Object.values(db.sessions).filter(s => s.name === name).length,
  }));
}

export function GET(req: Request) {
  if (!isAdmin(authName(req))) return json(403, { error: "Nur für Admins" });
  return json(200, { users: list() });
}

export const POST = handle(async req => {
  const me = authName(req);
  if (!isAdmin(me)) return json(403, { error: "Nur für Admins" });
  const body = await readBody<{ action?: unknown; name?: unknown; to?: unknown }>(req);
  const name = typeof body.name === "string" && db.users[body.name] ? body.name : null;
  if (!name) return json(404, { error: "Diesen Benutzer gibt es nicht." });
  if (body.action === "rename") {
    const to = String(body.to || "").trim();
    if (!NAME_RE.test(to)) return json(400, { error: "Name: 3–20 Zeichen, nur Buchstaben, Zahlen, Punkt, Minus oder Unterstrich." });
    const hit = findUser(to);
    if (hit && hit !== name) return json(409, { error: "Diesen Namen gibt es schon." });
    renameUser(name, to);
    return json(200, { users: list() });
  }
  if (body.action === "delete") {
    if (name === me) return json(400, { error: "Du kannst dich nicht selbst löschen." });
    deleteUser(name);
    return json(200, { users: list() });
  }
  return json(400, { error: "Unbekannte Aktion" });
});
