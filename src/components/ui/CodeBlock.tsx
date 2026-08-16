'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeSnippets {
  javascript: string;
  python: string;
  rust: string;
  solidity: string;
}

const DEFAULT_SNIPPETS: CodeSnippets = {
  javascript: `import { GrowthRadar } from '@growthradar/sdk';

const radar = new GrowthRadar({ apiKey: process.env.GROWTHRADAR_KEY });

// Query high-momentum AI infrastructure companies
const companies = await radar.companies.list({
  minGrowthScore: 85,
  sector: 'AI Infrastructure',
  hiringGrowth90d: 20
});

console.log(companies.data);`,

  python: `from growthradar import GrowthRadarClient

client = GrowthRadarClient(api_key="gr_live_98124...")

# Stream real-time growth intelligence alerts
alerts = client.alerts.stream(
    min_score=80,
    sectors=["AI Infrastructure", "Robotics"]
)

for alert in alerts:
    print(f"[{alert.timestamp}] {alert.company_name} Growth Score: {alert.score}")`,

  rust: `use growthradar_sdk::GrowthRadarClient;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error-[Error]>> {
    let client = GrowthRadarClient::new("gr_live_98124...");
    
    let proof = client.proofs().verify("GR-2026-08-16-00192").await?;
    println!("SHA-256 Verified Status: {}", proof.is_valid());
    Ok(())
}`,

  solidity: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IGrowthProofVerifier {
    function verifySnapshotHash(
        string calldata datasetId,
        bytes32 snapshotHash
    ) external view returns (bool verified, uint256 timestamp);
}

contract ResearchAudit {
    IGrowthProofVerifier public verifier;

    constructor(address _verifier) {
        verifier = IGrowthProofVerifier(_verifier);
    }
}`
};

export const CodeBlock: React.FC = () => {
  const [activeTab, setActiveTab] = useState<keyof CodeSnippets>('javascript');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DEFAULT_SNIPPETS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { key: keyof CodeSnippets; label: string }[] = [
    { key: 'javascript', label: 'JavaScript' },
    { key: 'python', label: 'Python' },
    { key: 'rust', label: 'Rust' },
    { key: 'solidity', label: 'Solidity' },
  ];

  return (
    <div className="rounded-2xl glass-panel border border-slate-800 overflow-hidden shadow-2xl">
      {/* Header Tabs */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
        <div className="flex items-center space-x-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === tab.key
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-all"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-4 bg-slate-950/90 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed">
        <pre className="whitespace-pre">
          <code>{DEFAULT_SNIPPETS[activeTab]}</code>
        </pre>
      </div>
    </div>
  );
};
