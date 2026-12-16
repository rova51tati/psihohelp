import { demoResponse } from "../_shared/demo-response.ts";
Deno.serve((req) => demoResponse(req, { reviews: [] }));
