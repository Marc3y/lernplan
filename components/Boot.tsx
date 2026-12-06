"use client";

import { useEffect } from "react";

const MAIN_HOST = "lernplan.marcey.net";
const OLD_HOSTS = ["physik.marcey.net"];
const PREFIX = "schwingungen15.";

function moveToMain() {
  const data: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) data[k] = localStorage.getItem(k) || "";
    }
  } catch {}
  let json = JSON.stringify(data);
  if (json.length > 400000) json = JSON.stringify(Object.fromEntries(Object.entries(data).filter(([k]) => !k.startsWith(PREFIX + "v2."))));
  const enc = btoa(unescape(encodeURIComponent(json)));
  location.replace("https://" + MAIN_HOST + location.pathname + "#move=" + enc);
}

function takeMoved() {
  const h = location.hash;
  if (!h.startsWith("#move=")) return;
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(h.slice(6)))));
    for (const [k, v] of Object.entries(data)) {
      if (k.startsWith(PREFIX) && typeof v === "string" && localStorage.getItem(k) == null) localStorage.setItem(k, v);
    }
  } catch {}
  history.replaceState(null, "", location.pathname + location.search);
}

export default function Boot() {
  useEffect(() => {
    if (OLD_HOSTS.includes(location.hostname)) {
      moveToMain();
      return;
    }
    takeMoved();
    import("@/lib/app");
  }, []);
  return null;
}
