export const SAMPLE_CLIPS = [
  {
    id: 1,
    category: "prompt",
    title: "React Debug Prompt",
    content:
      "You are an expert React developer. Debug the following component that causes infinite re-renders. Explain the root cause and provide a fixed version with comments.",
    tags: ["react", "debug", "gpt-4"],
    pinned: true,
    timestamp: Date.now() - 3600000,
    stars: 4,
  },
  {
    id: 2,
    category: "code",
    title: "useDebounce Hook",
    content: `function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}`,
    tags: ["react", "hooks", "utility"],
    pinned: false,
    timestamp: Date.now() - 7200000,
    stars: 5,
  },
  {
    id: 3,
    category: "command",
    title: "Docker Cleanup",
    content: "docker system prune -a --volumes --force",
    tags: ["docker", "cleanup"],
    pinned: true,
    timestamp: Date.now() - 10800000,
    stars: 3,
  },
  {
    id: 4,
    category: "response",
    title: "API Architecture Advice",
    content:
      "For your microservices architecture, I recommend: 1) Use an API Gateway (Kong or AWS API Gateway) for routing. 2) Implement circuit breakers with resilience4j. 3) Use event-driven communication via Kafka for async operations. 4) Centralize logging with ELK stack.",
    tags: ["architecture", "claude", "microservices"],
    pinned: false,
    timestamp: Date.now() - 14400000,
    stars: 5,
  },
  {
    id: 5,
    category: "keys",
    title: "Staging API Key",
    content: "sk-staging-••••••••••••••••••••••",
    tags: ["staging", "api"],
    pinned: false,
    timestamp: Date.now() - 18000000,
    stars: 0,
  },
  {
    id: 6,
    category: "prompt",
    title: "SQL Query Generator",
    content:
      "Given the following database schema, write an optimized PostgreSQL query that joins the users, orders, and products tables to find the top 10 customers by total spend in the last 90 days. Include CTEs for readability.",
    tags: ["sql", "postgres", "data"],
    pinned: false,
    timestamp: Date.now() - 21600000,
    stars: 4,
  },
  {
    id: 7,
    category: "code",
    title: "Fetch with Retry",
    content: `async function fetchWithRetry(url, opts = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, opts);
      if (res.ok) return res;
    } catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, 1000 * 2 ** i));
    }
  }
}`,
    tags: ["fetch", "utility", "async"],
    pinned: false,
    timestamp: Date.now() - 25200000,
    stars: 3,
  },
  {
    id: 8,
    category: "prompt",
    title: "Code Review Prompt",
    content:
      "Review this code as a senior engineer. Focus on: 1) Performance bottlenecks 2) Security vulnerabilities 3) Error handling gaps 4) Naming conventions. Rate severity as 🔴 critical, 🟡 warning, 🟢 suggestion.",
    tags: ["review", "senior", "quality"],
    pinned: true,
    timestamp: Date.now() - 28800000,
    stars: 5,
  },
];
