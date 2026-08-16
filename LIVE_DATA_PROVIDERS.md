# 🔌 Connecting Real-World Live Data to Finved

This guide details how to replace mock datasets with **real-world live data feeds** from open-source GitHub repositories, free financial APIs, GitHub developer telemetry, and Web3 protocol metrics.

---

## 1. 🌐 Recommended Live Data Sources & Open-Source Repos

### A. Company Financials, Valuations & SEC Filings
* **`OpenBB-finance/OpenBB`** *(Integrated in Finved)*:
  * **What it provides**: Stocks, FX, Crypto, SEC 10-K/10-Q filings, macroeconomic indicators (Fed Rate, CPI, GDP), and fundamental ratios.
  * **Free Data Connectors**: Yahoo Finance (`yfinance`), SEC EDGAR API, FRED (Federal Reserve Economic Data).
* **`ranaroussi/yfinance`** (Python / Node wrapper):
  * Scrape real-time stock prices, quarterly revenue growth, P/E ratios, and market cap.

### B. Developer Commit Velocity & GitHub Activity
* **GitHub REST API (`api.github.com`)**:
  * **Endpoint**: `GET /repos/{owner}/{repo}/stats/commit_activity`
  * **Metrics**: Weekly commit counts, stargazer count, active contributors, pull request merge rate.
* **`mergestat/mergestat`** (Open-Source GitHub Repo):
  * Run SQL queries against Git repositories to track developer velocity across organizations.

### C. Hiring Acceleration & Job Postings
* **`job-spy/JobSpy`** (Open-Source GitHub Repo):
  * Scraping library for real-time job listings across LinkedIn, Indeed, Glassdoor, and ZipRecruiter.
  * **Metrics**: Count open job postings per company over 30/60/90 days to measure hiring surge.

### D. Web3 Protocols & RWA Total Value Locked (TVL)
* **DefiLlama API** (`https://api.llama.fi` - 100% Free, no API key required):
  * **Endpoint**: `GET https://api.llama.fi/protocols`
  * **Metrics**: Real-time TVL, protocol fee revenue, chain breakdown for DeFi, RWA, and ZK networks.

### E. Financial News & Sentiment Telemetry
* **`xbbg-org/xnews`** *(Integrated in Finved)*:
  * Bloomberg-style breaking news headlines.
* **Finnhub.io API** / **NewsAPI.org**:
  * Real-time market news with free tier access.

---

## 2. 💻 Step-by-Step Code Implementation

### Example 1: Fetching Real GitHub Developer Velocity (Next.js API Route)

Create `src/app/api/github-velocity/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const repo = searchParams.get('repo') || 'facebook/react';

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        'User-Agent': 'Finved-App',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `token ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    const data = await res.json();

    return NextResponse.json({
      stars: data.stargazers_count,
      forks: data.forks_count,
      openIssues: data.open_issues_count,
      subscribers: data.subscribers_count,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 });
  }
}
```

---

### Example 2: Fetching Real Web3 TVL from DefiLlama (Free, No Key)

```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://api.llama.fi/protocols');
    const protocols = await res.json();

    // Filter top high-growth protocols
    const topProtocols = protocols.slice(0, 10).map((p: any) => ({
      name: p.name,
      symbol: p.symbol,
      tvl: p.tvl,
      change1d: p.change_1d,
      change7d: p.change_7d,
      chain: p.chain,
    }));

    return NextResponse.json({ status: 200, data: topProtocols });
  } catch (error) {
    return NextResponse.json({ error: 'DefiLlama API error' }, { status: 500 });
  }
}
```

---

## 3. 🏁 Summary Checklist for Production Real Data

1. **Get Free API Keys**:
   * GitHub PAT (Personal Access Token) for 5,000 req/hr rate limit.
   * DefiLlama API (Free, no key required).
   * OpenBB / FMP API Key (Free tier available).
   * Finnhub.io Key (Free tier: 60 req/min).
2. **Add Keys to `.env.local`**:
   ```bash
   GITHUB_TOKEN=ghp_your_token_here
   FINNHUB_API_KEY=your_key_here
   OPENBB_API_KEY=your_key_here
   ```
3. **Connect API Routes**: Replace `MOCK_COMPANIES` in `src/data/mockCompanies.ts` with API route fetchers in `src/lib/providers/`.
