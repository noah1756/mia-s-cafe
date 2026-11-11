/** Compares a typed admin passcode with the configured one in constant time. */
export function passcodeMatches(input: string, expected: string | undefined | null): boolean {
  if (!expected) return false;
  const a = input.trim();
  const b = expected.trim();
  if (a.length === 0 || b.length === 0) return false;
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}
