const getBaseUrl = () =>
  process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const getModel = () => process.env.OLLAMA_MODEL || "llama3.1:8b";

export const chat = async (messages) => {
  const response = await fetch(`${getBaseUrl()}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: getModel(),
      messages,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw { status: 502, message: "Ollama is unavailable" };
  }

  const data = await response.json();
  const content = data?.message?.content?.trim();

  if (!content) {
    throw { status: 502, message: "Empty response from Ollama" };
  }

  return content;
};
