// Server-only bridge to the existing n8n workflow (Chat Trigger node, "hosted/embedded chat" mode).
// The webhook URL lives in the N8N_CHAT_WEBHOOK_URL secret and never reaches the browser.
export type ChatResult = { ok: true; reply: string } | { ok: false; error: string };

export async function sendToN8n(sessionId: string, message: string): Promise<ChatResult> {
  const url = process.env["N8N_CHAT_WEBHOOK_URL"];
  if (!url) {
    return { ok: false, error: "The ANUE assistant isn't connected yet. Please try again later." };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sendMessage", sessionId, chatInput: message }),
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) {
      console.error(`n8n chat failed [${res.status}]: ${await res.text()}`);
      return { ok: false, error: "The assistant is unavailable right now. Nothing has been submitted." };
    }
    const data: unknown = await res.json();
    const first = Array.isArray(data) ? data[0] : data;
    const reply =
      first && typeof first === "object"
        ? ((first as Record<string, unknown>)["output"] ?? (first as Record<string, unknown>)["text"])
        : undefined;
    if (typeof reply !== "string" || !reply.trim()) {
      return { ok: false, error: "The assistant returned an empty response. Nothing has been submitted." };
    }
    return { ok: true, reply };
  } catch (e) {
    console.error("n8n chat error", e);
    return { ok: false, error: "We couldn't reach the assistant. Nothing has been submitted — please try again." };
  }
}
