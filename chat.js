// তোমার Cloudflare Worker-এর লিংক এখানে বসাও
const WORKER_URL = "https://gov-guide-ai.atmmohiuddin1298.workers.dev";

const chatLog = document.getElementById("chatLog");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");

// data.js-এর সব সেবাকে একটা লেখায় সাজাই, AI এটা দেখেই উত্তর দেবে
function buildContext() {
  return services.map(s => {
    const fees = s.fees.map(f => f.label + ": " + f.amount).join("; ") || "তথ্য নেই";
    return [
      "সেবা: " + s.name,
      "সারসংক্ষেপ: " + s.summary,
      "পোর্টাল: " + s.portal.url,
      "কাগজপত্র: " + s.documents.join("; "),
      "ধাপ: " + s.steps.join(" → "),
      "ফি: " + fees,
      "সময়: " + (s.time || "তথ্য নেই"),
      "নোট: " + s.notes.join("; ")
    ].join("\n");
  }).join("\n\n");
}

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return div;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  addMessage(question, "user");
  chatInput.value = "";
  chatSend.disabled = true;
  const waiting = addMessage("একটু অপেক্ষা করুন...", "bot");

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, context: buildContext() })
    });
    const data = await res.json();
    waiting.textContent = data.answer || "দুঃখিত, উত্তর পাওয়া যায়নি।";
  } catch (err) {
    waiting.textContent = "এখন উত্তর দেওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।";
  }

  chatSend.disabled = false;
  chatInput.focus();
});
