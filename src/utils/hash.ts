// Client-side only hashing for the mock account store (localStorage). This is
// a UI simulation — the real organisation login system lives in a separate
// backend repo and should be the actual source of truth for credentials.
export async function hashPassword(password: string): Promise<string> {
  const encoded = new TextEncoder().encode(`sqa-ai-tutor::${password}`)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function generateTwoFactorSecret(): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let secret = ''
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  for (const byte of bytes) {
    secret += alphabet[byte % alphabet.length]
  }
  return secret.match(/.{1,4}/g)!.join(' ')
}
