import { requestJson, safeMediaUrl, ServiceError, validateToken } from "./client.mjs";

export async function searchWeb(token, input, fetchImpl = globalThis.fetch) {
  const credential = validateToken(token);
  const query = typeof input.query === "string" ? input.query.trim() : "";
  if (!query || Array.from(query).length > 2048) throw new ServiceError("Enter a query of 1–2048 characters.");
  if (query.includes(credential)) throw new ServiceError("Remove your API key from the query.");
  const page = typeof input.page === "string" && /^\d+$/.test(input.page) ? Number(input.page) : input.page;
  if (!Number.isInteger(page) || page < 1 || page > 100) throw new ServiceError("Choose a page from 1 to 100.");
  if (input.confirmed !== true) throw new ServiceError("Confirm the cost for this search.");

  const response = await requestJson(fetchImpl, "/serp/google", credential,
    { query, type: "search", number: 10, page }, true);
  if (!response || typeof response !== "object" || Array.isArray(response) ||
    (response.organic != null && !Array.isArray(response.organic))) {
    throw new ServiceError("Unexpected search response. Check Ace request history before trying again.");
  }
  const redact = (value) => typeof value === "string" ? value.replaceAll(credential, "[redacted]") : "";
  return (response.organic || []).slice(0, 10).flatMap((record) => {
    if (!record || typeof record.link !== "string" || record.link.includes(credential)) return [];
    const url = safeMediaUrl(record.link);
    if (!url || url.includes(credential)) return [];
    return [{ url, title: redact(record.title).slice(0, 200) || new URL(url).hostname,
      snippet: redact(record.snippet).slice(0, 1500) }];
  });
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const token = $("token"), form = $("search-form"), button = $("search"), status = $("status"), results = $("results");
  const clearResults = () => { results.replaceChildren(); status.textContent = "Enter a query to search."; };
  token.addEventListener("input", clearResults);
  $("clear-token").addEventListener("click", () => { token.value = ""; clearResults(); });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const currentToken = token.value;
    button.disabled = true;
    results.replaceChildren();
    status.textContent = "Searching…";
    try {
      const received = await searchWeb(currentToken, {
        query: $("query").value, page: $("page").value, confirmed: $("acknowledge").checked,
      });
      if (token.value !== currentToken) return;
      for (const result of received) {
        const row = document.createElement("li"), link = document.createElement("a");
        link.href = result.url; link.textContent = result.title;
        link.target = "_blank"; link.rel = "noopener noreferrer";
        row.append(link);
        if (result.snippet) {
          const snippet = document.createElement("p"); snippet.textContent = result.snippet; row.append(snippet);
        }
        results.append(row);
      }
      status.textContent = received.length ? `${received.length} web results.` : "No web results were returned.";
    } catch (error) {
      if (token.value === currentToken) status.textContent = error.message;
    } finally {
      $("acknowledge").checked = false;
      button.disabled = false;
    }
  });
}
