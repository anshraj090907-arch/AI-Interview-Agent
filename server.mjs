import http from "node:http";

const port = Number(process.env.PORT || 8787);

const questions = [
  {
    id: "q1",
    topic: "Monitoring, Logging & Observability",
    difficulty: "Intermediate",
    text: "You deploy a retrieval-augmented generation service to production. Walk me through the observability signals you would instrument first, and explain why."
  },
  {
    id: "q2",
    topic: "Retrieval-Augmented Generation",
    difficulty: "Intermediate",
    text: "Your RAG system is returning plausible but poorly grounded answers. How would you isolate whether the issue is retrieval, prompt construction, or generation?"
  },
  {
    id: "q3",
    topic: "Vector Databases",
    difficulty: "Advanced",
    text: "A vector search endpoint has become slower as the corpus grows. What measurements and architectural changes would you investigate before changing the embedding model?"
  }
];

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  });
  res.end(payload);
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") return json(res, 204, {});
  if (req.method !== "POST" || req.url !== "/api/interview") {
    return json(res, 404, { error: "Not found" });
  }

  let raw = "";
  req.on("data", chunk => raw += chunk);
  req.on("end", () => {
    let input = {};
    try { input = raw ? JSON.parse(raw) : {}; } catch {}

    const profile = input.profile || {};
    const focus = profile.focus || "Production AI Systems";
    const index = Number(input.questionIndex || 0);

    const q = questions[index % questions.length];
    const adapted = {
      ...q,
      topic: index === 0 ? focus : q.topic,
      text: index === 0
        ? `Let's start with ${focus}. Tell me about a system you built or studied in this area. What was the hardest engineering decision you had to make?`
        : q.text
    };

    json(res, 200, {
      sessionId: `local-${Date.now()}`,
      question: adapted,
      meta: {
        profileId: profile.id || "demo",
        adaptive: true,
        source: "local-mock"
      }
    });
  });
});

server.listen(port, () => {
  console.log(`Interview Agent API listening on http://localhost:${port}`);
});