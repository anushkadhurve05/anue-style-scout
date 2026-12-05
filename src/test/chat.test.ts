import { afterEach, describe, expect, it, vi } from "vitest";
import { sendToN8n } from "@/lib/chat.server";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("n8n chat bridge", () => {
  it("reports not connected when no webhook URL is set", async () => {
    vi.stubEnv("N8N_CHAT_WEBHOOK_URL", "");
    const r = await sendToN8n("session-123", "hi");
    expect(r.ok).toBe(false);
  });
  it("never reports success when the workflow errors", async () => {
    vi.stubEnv("N8N_CHAT_WEBHOOK_URL", "https://n8n.example/webhook/x/chat");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("boom", { status: 500 })));
    const r = await sendToN8n("session-123", "confirm my order");
    expect(r).toEqual({ ok: false, error: expect.stringContaining("Nothing has been submitted") });
  });
  it("returns the workflow's reply text", async () => {
    vi.stubEnv("N8N_CHAT_WEBHOOK_URL", "https://n8n.example/webhook/x/chat");
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ output: "The serum is £64." })));
    expect(await sendToN8n("session-123", "price?")).toEqual({ ok: true, reply: "The serum is £64." });
  });
});
