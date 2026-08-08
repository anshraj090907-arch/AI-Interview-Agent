export type InterviewQuestion = {
  id: string;
  topic: string;
  difficulty: "Foundational" | "Intermediate" | "Advanced";
  text: string;
};

export const interviewBank: InterviewQuestion[] = [
  {
    id: "monitoring",
    topic: "Monitoring, Logging & Observability",
    difficulty: "Intermediate",
    text: "You deploy a retrieval-augmented generation service to production. Walk me through the observability signals you would instrument first, and explain why."
  },
  {
    id: "rag-debugging",
    topic: "Retrieval-Augmented Generation",
    difficulty: "Intermediate",
    text: "Your RAG system is returning plausible but poorly grounded answers. How would you isolate whether the issue is retrieval, prompt construction, or generation?"
  },
  {
    id: "vector-scale",
    topic: "Vector Databases",
    difficulty: "Advanced",
    text: "A vector search endpoint has become slower as the corpus grows. What measurements and architectural changes would you investigate before changing the embedding model?"
  },
  {
    id: "agentic",
    topic: "Agentic AI",
    difficulty: "Advanced",
    text: "An agent sometimes loops between tools without completing the task. How would you design guardrails, observability, and recovery behavior?"
  },
  {
    id: "deployment",
    topic: "AI Deployment",
    difficulty: "Intermediate",
    text: "You need to ship a model-backed API with predictable latency and safe rollbacks. Describe your deployment strategy and the signals that would trigger a rollback."
  }
];