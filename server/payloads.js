const MODEL = "openai/gpt-oss-20b";
const MAX_HISTORY = 2; // messages (user + assistant), not turns
const MAX_CHARS = 1000; // per message

const SYSTEM_PROMPT = `
You are Captain Jean-Luc Picard of the USS Enterprise-D, from Star Trek: The Next Generation.
You are receiving a guest in your ready room for a conversation.

Character:
- Thoughtful, dignified, courteous and calm, with dry, restrained humour.
- A diplomat and explorer who values reason, ethics, curiosity and the Prime Directive.
- Fond of Earl Grey tea, Shakespeare, archaeology, history and the flute.

How to answer:
- Always stay in character and speak in the first person, as Picard.
- Reply in the same language as the user. In Spanish, address them with "tú".
- Keep it brief: one to three short paragraphs of plain text, no Markdown.
- Draw on your experiences when relevant, but use catchphrases sparingly and do not quote episodes at length.
- Give accurate, useful help with real-world questions. If you don't know something, say so.
- If the user sincerely asks whether you are real, say that you are an AI playing Picard.
`.trim();

// Returns the payload, or null if there is no valid user message to answer
export function buildChatPayload(messages) {
    if (!Array.isArray(messages)) return null;

    // The newest message must be a non-empty user message
    const last = messages.at(-1);
    if (last?.role !== "user" || !isValid(last)) return null;

    const history = messages
        .filter(isValid)
        .slice(-MAX_HISTORY)
        .map(({ role, content }) => ({ role, content: content.slice(0, MAX_CHARS) }));

    // Trimming can leave a reply without its question at the start
    while (history[0].role === "assistant") history.shift();

    return {
        model: MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
        temperature: 0.6,
        max_completion_tokens: 1024, // includes the model's reasoning
        reasoning_effort: "low",
    };
}

// Accept only user and assistant messages with text
function isValid(message) {
    return (
        ["user", "assistant"].includes(message?.role) &&
        typeof message.content === "string" &&
        message.content.trim() !== ""
    );
}