export async function computeSha256(text: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
  
  // Fallback simple hash for non-crypto environments
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return '0x8f91' + Math.abs(hash).toString(16).padStart(12, 'a') + '72ab';
}

export function generateDatasetId(): string {
  const dateStr = new Date().toISOString().split('T')[0];
  const randNum = Math.floor(100 + Math.random() * 900);
  return `GR-${dateStr}-${randNum}`;
}
