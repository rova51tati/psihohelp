import { describe, it, expect, vi } from "vitest";
import { demoResponse } from "../../supabase/functions/_shared/demo-response";

describe("Demonstrația nu prelucrează trimiteri reale", () => {
  it.each(["create-booking", "send-test-results", "send-report", "send-contact-message"])("%s nu citește date personale sau trimite emailuri", async endpoint => {
    const req = new Request(`https://example.test/${endpoint}`, { method: "POST", body: "date personale fictive" });
    const read = vi.spyOn(req, "json");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const response = demoResponse(req);
    expect(await response.json()).toMatchObject({ success: false, demo: true });
    expect(req.bodyUsed).toBe(false);
    expect(read).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });
  it("calendarul public nu dezvăluie programări reale", async () => {
    const response = demoResponse(new Request("https://example.test/get-booked-slots"), { slots: {} });
    expect(await response.json()).toMatchObject({ demo: true, slots: {} });
  });
});

import { useDemoServices } from "@/hooks/use-demo-services";
import { getMockBookedSlots } from "@/data/services";
describe("Calendarul funcționează fără date live", () => {
  it("oferă un catalog local pentru selectarea demonstrativă", () => {
    expect(useDemoServices().data.find(s => s.slug === "consiliere-1-la-1")?.duration).toBe(50);
  });
  it("oferă sloturi demonstrative fără cereri de rețea", () => {
    const spy = vi.spyOn(globalThis, "fetch");
    expect(Object.values(getMockBookedSlots("voica-denise")).flat().length).toBeGreaterThan(0);
    expect(spy).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
