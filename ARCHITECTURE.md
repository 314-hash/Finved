# 🏗️ Finved Technical Architecture

**Finved** is architected as an enterprise-grade full-stack Web application combining Next.js App Router, OpenBB financial SDK integration, xnews NLP sentiment feeds, multi-agent AI copilot orchestration, and GrowthProof SHA-256 dataset snapshot provenance.

---

## 🏛️ System Architecture Diagram

```text
                           DATA SOURCES
                                 │
     ┌───────────────────────────┼───────────────────────────┐
     ↓                           ↓                           ↓
  OpenBB SDK                  xnews Wire              Company Data
 (Equities, FX,           (Bloomberg Feed,           (SEC, GitHub,
 Crypto, Macro)           Sentiment Scoring)         Hiring, Revenue)
     │                           │                           │
     └───────────────────────────┼───────────────────────────┘
                                 ↓
                         DATA NORMALIZATION
                                 │
                         AI MULTI-AGENT
                                 │
               ┌─────────────────┴─────────────────┐
               ↓                                   ↓
        GROWTH ENGINE                         RISK ENGINE
         (0-100 Score)                       (Warning Factors)
               ↓                                   ↓
               └─────────────────┬─────────────────┘
                                 ↓
                         GROWTHPROOF CHAIN
                        (SHA-256 Hashing)
                                 ↓
                    NEXT.JS REACT 19 FRONTEND
                                 │
               ┌─────────────────┴─────────────────┐
               ↓                                   ↓
        FINVED DASHBOARD                     REST / SDK APIs
```

---

## 📦 Directory Structure

```
Finved/
├── public/
│   ├── logo.png                 # Official Finved Brand Logo
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Main Root Layout with Finved branding
│   │   ├── page.tsx             # Homepage with logo, OpenBB & xnews cards
│   │   ├── dashboard/           # Analytics Dashboard
│   │   ├── terminal/            # OpenBB Financial Terminal Page
│   │   ├── news/                # xnews Bloomberg-Style News Terminal
│   │   ├── radar/               # Growth Radar Discovery Engine
│   │   ├── company/[id]/        # Deep-dive Company Intelligence Page
│   │   ├── ai-agent/            # AI Copilot & Autonomous Agents
│   │   ├── proof/               # GrowthProof Blockchain Provenance
│   │   ├── reputation/          # Reputation Network & Marketplace
│   │   ├── alerts/              # Opportunity Radar & Trigger Rules
│   │   └── developers/          # Developer API Portal & Playground
│   ├── components/
│   │   ├── layout/ (Navbar, Sidebar, Footer)
│   │   ├── openbb/ (TerminalWidget, FundamentalRatios)
│   │   ├── news/ (NewsStream, SentimentChart)
│   │   ├── radar/ (CompanyTable, RadarChart, SectorHeatmap)
│   │   ├── company/ (MomentumTimeline, CompetitorCompare)
│   │   ├── ai/ (AgentChat, AgentOrchestrator)
│   │   ├── proof/ (HashVerifier, MarketplaceGrid)
│   │   └── ui/ (CommandPalette, GrowthScoreBadge, GlassCard, CodeBlock)
│   ├── data/ (mockOpenBB, mockXNews, mockCompanies, mockAlerts, mockProofs, mockMarketplace)
│   ├── lib/ (utils, hash)
│   └── types/ (index.ts)
└── PITCH.md / ARCHITECTURE.md / DEPLOYMENT.md
```

---

## 🔐 GrowthProof Hashing Specification

Every research snapshot is serialized into canonical JSON, normalized, and hashed using standard SHA-256:

```text
Canonical Data Payload → UTF-8 Encoder → WebCrypto Subtle Digest SHA-256 → 0x8f91...
```
