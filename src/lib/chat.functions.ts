import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sendToN8n } from "./chat.server";

export const sendChatMessage = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ sessionId: z.string().min(8).max(64), message: z.string().trim().min(1).max(1000) }).parse(d),
  )
  .handler(({ data }) => sendToN8n(data.sessionId, data.message));
