export const projects = [
  {
    id: "devault",
    name: "DeVault",
    stack: "Python, raw sockets, Flask, React",
    description:
      "A distributed key-value store built from scratch with no distributed systems libraries. Consistent hashing with an MD5 ring, replication across a 3-node cluster, heartbeat-based failover and recovery, plus a Flask REST API and a live React dashboard.",
    colorA: "#E8A99C",
    colorB: "#B7DAD4",
    vinyl: "#3D2E2A",
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "arthasetu",
    name: "ArthaSetu",
    stack: "LangChain, LLaMA3, RAG",
    description:
      "An AI banking agent designed around a two-type customer classification system, resolving conflicting signals between exposure gaps and convenience gaps to route advice appropriately.",
    colorA: "#A9C4B8",
    colorB: "#E4D9A8",
    vinyl: "#2A332E",
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "moodify",
    name: "Moodify",
    stack: "LLaMA3, Ollama, Spotify + TMDB data",
    description:
      "A mood-based music and movie recommender. Extracts mood via a local LLM, then matches it against a Spotify tracks dataset using cosine similarity, with TMDB integration for live movie posters.",
    colorA: "#E4C1A8",
    colorB: "#C6B7DA",
    vinyl: "#332A2E",
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "rag-project",
    name: "RAG Project",
    stack: "LangChain, ChromaDB, Ollama, Flask",
    description:
      "A locally-run PDF question-answering app using nomic-embed-text embeddings and ChromaDB for retrieval — the foundation project that established the stack used across later work.",
    colorA: "#B7C6DA",
    colorB: "#E8C1B0",
    vinyl: "#2A2E33",
    images: [],
    links: { github: "", live: "" },
  },
];