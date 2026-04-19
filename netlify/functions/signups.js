import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const store = getStore({ name: "inkwell-signups", consistency: "strong" });

  if (req.method === "GET") {
    const data = await store.get("shifts", { type: "json" });
    return Response.json(data || {});
  }

  if (req.method === "POST") {
    const body = await req.json();
    await store.setJSON("shifts", body);
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/api/signups" };
