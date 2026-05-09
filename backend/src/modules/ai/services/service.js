import * as aiRepository from "../repositories/repository.js";
import { mapAiReply } from "../mappers/mapper.js";

const SYSTEM_PROMPT =
  "You are an AI salon booking assistant for Hair Rap by YOYO. Be concise, friendly, and helpful. If asked whether you are AI, confirm that you are the AI assistant for Hair Rap by YOYO.";

const buildContextPrompt = (context = {}) => {
  const parts = [];
  if (typeof context.onServicePage === "boolean") {
    parts.push(
      context.onServicePage
        ? "User is on a service booking page."
        : "User is browsing services.",
    );
  }
  if (typeof context.bookingsCount === "number") {
    parts.push(`User has ${context.bookingsCount} bookings.`);
  }
  return parts.join(" ").trim();
};

export const chat = async ({ message, context = {}, history = [] }) => {
  const contextPrompt = buildContextPrompt(context);
  const trimmedHistory = Array.isArray(history) ? history.slice(-8) : [];

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...(contextPrompt ? [{ role: "system", content: contextPrompt }] : []),
    ...trimmedHistory,
    { role: "user", content: message },
  ];

  const reply = await aiRepository.chat(messages);
  return mapAiReply(reply);
};
