# 🧠 Site Savvy — RAG Chat Example (Next.js)

> ⚠️ **Note**: This is a personal learning project, based on the [Upstash RAG Chat SDK](https://github.com/upstash/rag-chat). I'm using this to explore how to build AI chatbots that can interact with website content using RAG (Retrieval-Augmented Generation) techniques.

This is a minimal example of using [Upstash RAG Chat SDK](https://github.com/upstash/rag-chat) to build an AI chatbot that can chat with your website content using Retrieval-Augmented Generation (RAG).

Built with:

- [Next.js 14](https://nextjs.org/)
- [Upstash RAG Chat SDK](https://github.com/upstash/rag-chat)
- [Upstash Vector & Redis](https://upstash.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [@nextui-org/react](https://nextui.org/)

---

## 🚀 Features

- Chat UI with streaming AI responses
- RAG-based context from website content
- Persistent chat history using Upstash Redis
- Fast vector search with Upstash Vector
- Fully styled using Tailwind & NextUI

---

## 🛠️ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/obbylee/site-savvy.git
cd site-savvy
```

### 2. Install dependencies

```bash
bun install
#or
npm install
```

### 3.Set up environment variables

```env
UPSTASH_VECTOR_REST_URL="https://your-vector-db-url.upstash.io"
UPSTASH_VECTOR_REST_TOKEN="your-vector-db-token"

UPSTASH_REDIS_REST_URL="https://your-redis-url.upstash.io"
UPSTASH_REDIS_REST_TOKEN="your-redis-token"

QSTASH_TOKEN="your-qstash-token-if-used"
```

### 4. Run the dev server

```bash
bun dev
#or
npm run dev
```

Visit http://localhost:3000

### 🧩 Tech Stack

| Tech           | Description                     |
| -------------- | ------------------------------- |
| Next.js        | React framework with App Router |
| Upstash Vector | Stores and retrieves embeddings |
| Upstash Redis  | Stores chat history             |
| OpenAI API     | Generates responses using LLM   |
| Tailwind CSS   | Utility-first styling           |
| NextUI         | React component library         |
