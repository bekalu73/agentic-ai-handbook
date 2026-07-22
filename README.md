# 🧠 Agentic AI Interactive Textbook

> **Learn Agentic AI from First Principles before writing a single line of code.**

Welcome to the **Agentic AI Interactive Textbook**—a concept-first, comic-styled educational platform designed for developers, architects, and AI engineers who want to deeply understand how artificial intelligence systems actually work internally.

---

## 🌟 Mission & Teaching Philosophy

Many resources teach you *how* to use AI framework SDKs, but very few teach you **why** each concept was invented in the first place. 

This textbook follows a **First-Principles Teaching Approach**:
1. **Understanding before Implementation**: Understand the problem, history, internal mechanics, trade-offs, and architecture before writing code.
2. **Strict Logical Progression**: Every lesson builds directly upon foundational knowledge in dependency order (from basic AI to Neural Networks, LLMs, Embeddings, RAG, Agents, and Production AI Infrastructure).
3. **Comprehensive 17-Part Structure**: Every topic includes real-world analogies, internal Mermaid architecture diagrams, step-by-step flows, terminology glossaries, common misconceptions, industry use cases, key takeaways, and interactive quizzes.

---

## 📚 Curriculum Blueprint

The platform contains 26 publication-ready modules organized across 7 core categories:

```
AI Foundations ➔ Neural Networks ➔ Large Language Models ➔ Embeddings & Vector Search ➔ RAG ➔ AI Agents ➔ Production AI
```

### 🧠 1. AI Foundations
- **What is Artificial Intelligence?** – Intelligence paradigms, history from 1950s to LLMs, core pillars.
- **Machine Learning Basics** – Supervised, unsupervised, reinforcement learning, and training mechanics.
- **Deep Learning Introduced** – Feature representation, depth vs breadth, GPU acceleration logic.

### 🔗 2. Neural Networks
- **Neural Networks 101** – Perceptrons, activation functions, backpropagation, and loss minimization.
- **Transformers Explained** – Attention mechanisms, Self-Attention, Positional Encodings, and QKV matrices.

### 💬 3. Large Language Models
- **LLM Fundamentals** – Autoregressive generation, pre-training vs instruction tuning, temperature sampling.
- **Tokens and Tokenization** – BPE tokenizers, subword splitting, vocabulary distributions, context impact.
- **Prompt Engineering, Function Calling & Structured Outputs** – Role prompting, JSON Schema enforcement, logit masking, and grammar-constrained decoding.

### 🔍 4. Embeddings & Vector Search
- **Embeddings Explained** – High-dimensional vector spaces, semantic proximity, dot products, and cosine distance.
- **Vector Search Magic** – Nearest neighbor discovery, high-dimensional geometry, similarity metrics.
- **Vector Databases & Indexing** – HNSW multi-layer graphs, FAISS, IVF-PQ quantization, and sub-linear ANN search.

### 📚 5. Retrieval-Augmented Generation (RAG)
- **RAG Foundations** – Connecting LLMs to external data, ground truth injection, and hallucination reduction.
- **Context Windows, Chunking & Metadata** – Token window limits, semantic splitting, overlap, metadata filtering.
- **Advanced RAG** – Query rewriting, multi-query expansion, context compression, parent-child chunking.
- **Hybrid Search & Retrieval** – Combining BM25 keyword search with dense vector embeddings via Reciprocal Rank Fusion (RRF).
- **Re-Ranking** – Bi-Encoder vs Cross-Encoder models, precision scoring, top-K filtering.

### 🤖 6. AI Agents
- **Agent Basics** – Autonomous loops, tool calling, perception-action environment cycles.
- **ReAct Pattern** – Interleaving Reasoning (Thought) and Action steps for transparent execution.
- **Agent Memory, Planning & Reflection** – Short-term context vs long-term memory, Tree of Thoughts, Reflexion loops.
- **Multi-Agent Systems** – Hierarchical manager-worker patterns, agent delegation, swarm communication.
- **Model Context Protocol (MCP)** – The open JSON-RPC 2.0 standard connecting AI clients to tools and enterprise data.

### 🚀 7. Production AI
- **AI Security & Threat Modeling** – Prompt injection, jailbreaking, data exfiltration, indirect injection defense.
- **AI Security & Guardrails** – Structural input/output verification, topic control, PII redaction.
- **Evaluation & Observability** – Ragas metrics (Faithfulness, Answer Relevance), LLM-as-a-Judge, trace logging.
- **AI Gateways, Routing & Caching** – Reverse proxy architecture, semantic prompt caching, cost-based model routing, multi-provider failover.
- **AI System Architecture** – Sequential chains, ETL ingestion pipelines, cyclic state graphs (DAGs), human-in-the-loop checkpointing.

---

## 🎨 Design & Aesthetic Features

- **Comic-Inspired Styling**: Fun, energetic design featuring thick borders (`comic-box`), pop shadows, halftone hero patterns, and custom badge elements.
- **Typography**: Paired with **Fredoka** for expressive comic headings and **Comic Neue** for friendly reading.
- **Vibrant Palette**: Styled with curated warm orange (`#f97316`), amber, and stone tones for both Light and Dark modes.
- **Interactive Engineering**:
  - 📊 **Mermaid Diagrams**: Visualizing internal data flows and execution graphs.
  - ❓ **Interactive Quizzes**: Instant feedback, answer validation, and score tracking.
  - 📖 **Glossary & Search**: Quick fuzzy search modal (`⌘K`) and collapsible term indexes.
  - ⏱️ **Reading Progress**: Top scroll progress indicator and Table of Contents tracking.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS Comic Design System
- **Fonts**: [Google Fonts](https://fonts.google.com/) (`Comic_Neue`, `Fredoka`)
- **Diagrams**: [Mermaid.js](https://mermaid.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, pnpm, or yarn

### Installation & Local Run

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/agentic-ai.git
   cd agentic-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to explore the textbook!

4. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📜 Code Policy & Scope

In accordance with our core educational guidelines ([AGENTS.md](file:///Users/mac/personal/agentic-ai/AGENTS.md)):
- **Phase 1 (Current)**: Focuses 100% on **concept mastery, intuition, architecture, and design patterns**. No code tutorials or framework syntax dumps.
- **Phase 2 (Future)**: Hands-on implementation and coding projects will be introduced after foundational concepts are fully established.

---

## 🤝 Contributing

Contributions to improve lesson depth, fix typos, or add new conceptual diagrams are welcome! Please ensure all new content strictly follows the 17-part lesson structure defined in [`AGENTS.md`](file:///Users/mac/personal/agentic-ai/AGENTS.md).

---

## 📄 License

This project is open-source under the MIT License. Feel free to use it for learning and teaching!
