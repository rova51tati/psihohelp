const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Content-Type": "application/json",
};
// Intentionally never read the request body: the project accepts no real submissions.
export function demoResponse(req: Request, extra: Record<string, unknown> = {}): Response {
  if (req.method === "OPTIONS") return new Response(null, { headers });
  return new Response(JSON.stringify({ success: false, demo: true, message: "Proiect demonstrativ: datele nu sunt salvate și nu se trimit emailuri.", ...extra }), { status: 200, headers });
}
