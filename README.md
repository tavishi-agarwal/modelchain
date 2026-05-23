# ModelChain - AI Model Marketplace MVP

**ModelChain** is a developer-grade, premium full-stack AI model marketplace MVP. The platform features an Obsidian-Teal dark visual design, responsive layout widgets, real-time telemetry metrics sparklines, and a **fully functional PyTorch inference sandbox service** executing classifications on CPU-tensors in real-time.

Designed with inspiration from Vercel, Linear.app, and Stripe, ModelChain provides a portfolio-ready demonstration of full-stack engineering, combining containerized architectures, PostgreSQL relations, and interactive client states.

---

## 🚀 Key Features

* **Real PyTorch Inference Engine**: Raw `torch.nn.Module` sentiment classification network running forward-pass operations on CPU tensors. Zero external remote weight downloads.
* **Obsidian Dark Visual Theme**: Translucent glassmorphic panels, glowing neon teal overlays, and custom slide-out mobile draw menus built on Tailwind CSS and Framer Motion.
* **NextAuth Session Integration**: Credentials provider auth flow connecting Next.js clients securely to database entries.
* **Aggregated Dashboard Analytics**: Metric telemetry panels representing latencies, costs, and success rates, complete with custom SVG sparkline vector graphs drawn dynamically.
* **Comprehensive Model Registry**: Catalog grid layouts supporting category filtering (NLP, Computer Vision, Audio) and search query indexing.

---

## 🛠 Tech Stack

* **Frontend**: Next.js 14 (App Router, TypeScript, Tailwind CSS, Framer Motion, NextAuth.js, Lucide Icons)
* **Backend**: FastAPI (Python 3.10+, PyTorch CPU, SQLAlchemy ORM, Pydantic v2 validation)
* **Database**: PostgreSQL 15 (persistent tables for users, metadata nodes, and latency logs)
* **Containerization**: Docker & Docker Compose (single command orchestrator boot)

---

## 📂 Architecture Overview

```
                          +-----------------------------------+
                          |     Next.js Client (TypeScript)   |
                          |  - NextAuth Account Session       |
                          |  - Interactive Playground         |
                          |  - Custom SVG Sparkline Graphs    |
                          +-----------------+-----------------+
                                            |
                                  HTTP REST / JWT JSON
                                            |
                                            v
                          +-----------------+-----------------+
                          |      FastAPI Backend Server       |
                          |  - SQLAlchemy ORM Data Controller  |
                          |  - Models, Logs, Analytics Routers|
                          +--------+-----------------+--------+
                                   |                 |
                          SQL query|                 | Forward Pass
                                   v                 v
                        +----------+---+   +---------+--------+
                        |  PostgreSQL  |   |   PyTorch CPU    |
                        |   Database   |   | Inference Engine |
                        +--------------+   +------------------+
```

---

## ⚙️ Quick Start Setup

To spin up the entire containerized stack with a single command, ensure you have Docker installed and run:

```bash
# 1. Clone or navigate to the directory
cd modelchain

# 2. Boot all services in background
docker-compose up --build -d
```

Once all containers complete building, the platform exposes the following endpoints:
* **Frontend Application**: [http://localhost:3000](http://localhost:3000)
* **FastAPI Backend Server**: [http://localhost:8000](http://localhost:8000)
* **Interactive OpenAPI Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 📡 API Documentation Summary

### Authentication
* `POST /api/auth/register` - Create a new developer account.
* `POST /api/auth/login` - Authenticate account and retrieve profile details.

### Model Registry
* `GET /api/models` - Fetch catalog items. Supports `category` and search query parameters.
* `POST /api/models` - Upload/Register a new model card.
* `GET /api/models/{id_or_slug}` - Fetch individual model readme cards.

### Inference & Analytics
* `POST /api/inference/{model_id}` - Runs PyTorch sequence forward pass, increments stats, and records latency.
* `GET /api/analytics` - Calculates telemetry stats and maps 7-day sparkline coordinates.

---

## 🗺 Future Roadmap (Phase 4: Blockchain)

To expand ModelChain into a decentralized computing marketplace, Phase 4 will introduce:
1. **Web3 Wallet Authentications**: Integrate `wagmi` / `RainbowKit` to support MetaMask, WalletConnect, and Coinbase auth sessions.
2. **Pay-Per-Use Smart Contracts**: Deploy ERC-20 utility token pipelines allowing users to purchase inference compute credits.
3. **Proof-of-Inference Cryptographic Receipts**: Store cryptographically signed outputs and latency hashes on-chain to verify compute compliance.
