const API_URL = "http://localhost:5000/api/analyze";
const resultDiv = document.getElementById("result");

// Reusable backend call
async function analyzeText(text) {
  resultDiv.innerText = "Analyzing...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    return await res.json();
  } catch (err) {
    return { error: "Backend not reachable" };
  }
}

// Display result
function showResult(data) {
  if (data.error) {
    resultDiv.innerText = data.error;
    return;
  }

  resultDiv.innerHTML = `
    <strong>Score:</strong> ${data.credibility_score}<br/>
    <strong>Verdict:</strong> ${data.verdict}<br/>
    <strong>Reasons:</strong>
    <ul>${data.reasons.map(r => `<li>${r}</li>`).join("")}</ul>
  `;
}

// OPTION 1 — Whole page
document.getElementById("checkPage").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    chrome.tabs.sendMessage(
      tabs[0].id,
      { type: "GET_PAGE_TEXT" },
      async response => {
        const data = await analyzeText(response.text);
        showResult(data);
      }
    );
  });
});

// OPTION 2 — Selected text
document.getElementById("checkSelected").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    chrome.tabs.sendMessage(
      tabs[0].id,
      { type: "GET_SELECTED_TEXT" },
      async response => {
        if (!response.text) {
          alert("Please select some text first.");
          return;
        }

        const data = await analyzeText(response.text);
        showResult(data);
      }
    );
  });
});

// OPTION 3 — Paste text
document.getElementById("checkPaste").addEventListener("click", async () => {
  const text = document.getElementById("newsText").value;
  if (!text) {
    alert("Paste some text first.");
    return;
  }

  const data = await analyzeText(text);
  showResult(data);
});
