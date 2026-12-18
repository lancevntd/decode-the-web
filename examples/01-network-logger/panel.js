// Listens to every request the inspected page finishes,
// keeps only JSON responses, and shows them in a table.
const rows = document.getElementById("rows");

chrome.devtools.network.onRequestFinished.addListener((request) => {
  const mime = request.response.content.mimeType || "";
  if (!mime.includes("json")) return; // ignore images, scripts, HTML…

  request.getContent((body) => {
    // Show the first-level keys of the JSON so you can see its "shape".
    let keys = "";
    try {
      const data = JSON.parse(body);
      keys = Array.isArray(data)
        ? `array (${data.length} items)`
        : Object.keys(data).slice(0, 8).join(", ");
    } catch {
      keys = "(not parseable)";
    }

    const tr = document.createElement("tr");
    for (const text of [
      request.request.method,
      request.response.status,
      request.request.url,
      keys,
    ]) {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    }
    tr.children[2].className = "url";
    rows.prepend(tr);
  });
});

document.getElementById("clear").onclick = () => (rows.innerHTML = "");
