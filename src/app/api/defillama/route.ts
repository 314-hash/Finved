import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://api.llama.fi/protocols', {
      next: { revalidate: 300 }, // Cache for 5 mins
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'DefiLlama API unavailable' }, { status: 502 });
    }

    const protocols = await res.json();

    const topProtocols = protocols.slice(0, 10).map((p: { name: string; symbol: string; tvl: number; change_1d: number; change_7d: number; chain: string }) => ({
      name: p.name,
      symbol: p.symbol,
      tvl: p.tvl,
      change1d: p.change_1d,
      change7d: p.change_7d,
      chain: p.chain,
    }));

    return NextResponse.json({ status: 200, count: topProtocols.length, data: topProtocols });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch DefiLlama protocols' }, { status: 500 });
  }
}
