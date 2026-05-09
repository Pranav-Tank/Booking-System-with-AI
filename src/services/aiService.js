const FALLBACK_MESSAGE =
  "Sorry, I did not understand that. Ask me about bookings, slots, or services.";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const createMockResponse = (message, context = {}) => {
  const lower = message.toLowerCase();

  if (
    lower === "hi" ||
    lower === "hello" ||
    lower === "hey" ||
    lower.startsWith("hi ") ||
    lower.startsWith("hello ") ||
    lower.startsWith("hey ")
  ) {
    return "Hi! Ask me about services, booking slots, or canceling a booking.";
  }

  if (
    lower.includes("are you ai") ||
    lower.includes("are u ai") ||
    lower.includes("are you a bot") ||
    lower.includes("are u a bot")
  ) {
    return "Yes, I am the AI assistant for Hair Rap by YOYO. How can I help?";
  }

  if (lower.includes("which service") || lower.includes("recommend")) {
    return "Tell me your goal (haircut, color, spa). If unsure, start with Hair Cut for a fresh look.";
  }

  if (lower.includes("book an appointment") || lower.includes("appointment")) {
    return "Open Services, pick a salon, choose date/time, then confirm your booking.";
  }

  if (lower.includes("explore services") || lower.includes("services")) {
    return "You can explore services on the Services page. Want haircut, spa, or color?";
  }

  if (lower.includes("my bookings") || lower.includes("booking status")) {
    if (!context.bookingsCount) {
      return "You do not have bookings yet. Start from Services to create one.";
    }
    return "Go to Dashboard to view, reschedule, or cancel your booking.";
  }

  if (lower.includes("talk to expert") || lower.includes("consult")) {
    return "I can connect you with a stylist. Share your hair goal and preferred time.";
  }

  if (lower.includes("product") || lower.includes("salon products")) {
    return "Here are 5 product ideas: argan oil serum, heat protectant spray, volume mousse, sulfate-free shampoo, scalp tonic.";
  }

  if (lower.includes("book") || lower.includes("appointment")) {
    if (context.onServicePage) {
      return "Pick a date and time, then press Book Now.";
    }
    return "Open the Services page and choose a salon. I can guide you from there.";
  }

  if (
    lower.includes("today") ||
    lower.includes("slots") ||
    lower.includes("available")
  ) {
    return "Today has slots like 10:00 AM, 11:30 AM, 2:00 PM, 3:00 PM.";
  }

  if (lower.includes("tomorrow")) {
    return "Tomorrow is open. Do you want morning or afternoon slots?";
  }

  if (lower.includes("cancel")) {
    if (!context.bookingsCount) {
      return "You do not have bookings yet. Start from Services and book your first slot.";
    }
    return "Go to Dashboard and click Cancel on the booking you want to remove.";
  }

  if (lower.includes("price") || lower.includes("cost")) {
    return "Most services range from Rs 399 to Rs 749. Want to filter by price?";
  }

  return FALLBACK_MESSAGE;
};

const callOpenAI = async (message, context = {}, history = []) => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const contextHint = context.onServicePage
    ? "User is on a service booking page."
    : "User is browsing services.";
  const bookingHint = context.bookingsCount
    ? `User has ${context.bookingsCount} bookings.`
    : "User has no bookings.";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a friendly salon booking assistant for Hair Rap by YOYO. Be concise and helpful.",
        },
        {
          role: "system",
          content: `${contextHint} ${bookingHint}`,
        },
        ...history,
        { role: "user", content: message },
      ],
      max_tokens: 120,
      temperature: 0.4,
    }),
  });

  if (!response.ok) {
    return { reply: null, status: response.status };
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  return { reply: text || null, status: response.status };
};

const callOllamaProxy = async (message, context = {}, history = []) => {
  const response = await fetch(`${API_BASE_URL}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, context, history }),
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data?.reply || null;
};

export const getAIResponse = async (message, context = {}, history = []) => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const provider = (import.meta.env.VITE_AI_PROVIDER || "ollama").toLowerCase();

  if (provider === "ollama") {
    const aiResponse = await callOllamaProxy(message, context, history);
    if (aiResponse) {
      return aiResponse;
    }
    console.warn("Ollama proxy failed, falling back to mock response.");
  }

  if (provider === "openai" && apiKey) {
    const result = await callOpenAI(message, context, history);
    if (result?.reply) {
      return result.reply;
    }
    if (result?.status === 429) {
      console.warn("OpenAI rate limited. Trying Ollama proxy.");
      const ollamaReply = await callOllamaProxy(message, context, history);
      if (ollamaReply) {
        return ollamaReply;
      }
    }
    console.warn("OpenAI call failed, falling back to mock response.");
  }

  await delay(350);
  return createMockResponse(message, context);
};
