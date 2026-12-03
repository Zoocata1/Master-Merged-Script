// MASTER SCRIPT V5.6.2 — Output
const modifier = (text) => {
  const original = (
    typeof text === "string" && text.length
  ) ? text : "\u200B";

  // Capture ownership before a successful parser clears its pending state.
  // A later host error must never restore the unprocessed private response.
  let privateResponse = false;
  try {
    privateResponse = typeof MCPV62PrivateResponseRisk === "function"
      ? MCPV62PrivateResponseRisk(original)
      : !!String(state.InnerSelf?.agent || "").trim();
  } catch (_) {
    privateResponse = true;
  }

  const fallback = () => {
    if (privateResponse ||
        (typeof MCPV62_OUTPUT_PRIVATE !== "undefined" && MCPV62_OUTPUT_PRIVATE)) {
      try {
        state.message = "A private model response was withheld after a script error. Continue with a new generation.";
      } catch (_) {}
      return "\u200B";
    }
    return original;
  };

  // Final presentation boundary only. No module sees this added space.
  const withLeadingSpace = (value) => {
    const safe = (
      typeof value === "string" && value.length
    ) ? value : original;
    return /^\s/.test(safe) ? safe : ` ${safe}`;
  };

  try {
    const result = MCPV5Run("output", original);
    if (
      result &&
      typeof result === "object" &&
      typeof result.text === "string" &&
      result.text.length
    ) {
      const finalText = withLeadingSpace(String(result.text));
      return { text: finalText };
    }
    return { text: withLeadingSpace(fallback()) };
  } catch (error) {
    try { log("MCP V5.6.2 output error:", error); } catch (_) {}
    return { text: withLeadingSpace(fallback()) };
  }
}

modifier(text)
