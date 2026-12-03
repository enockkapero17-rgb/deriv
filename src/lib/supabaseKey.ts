export type SupabaseKeyKind =
  | "publishable"
  | "anon"
  | "secret"
  | "invalid";

const decodeBase64 = (value: string) => {
  const alphabet =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const bytes: number[] = [];
  let accumulator = 0;
  let bitCount = 0;

  for (const character of value) {
    if (character === "=") break;
    const digit = alphabet.indexOf(character);
    if (digit < 0) return null;

    accumulator = (accumulator << 6) | digit;
    bitCount += 6;

    if (bitCount >= 8) {
      bitCount -= 8;
      bytes.push((accumulator >> bitCount) & 0xff);
      accumulator &= (1 << bitCount) - 1;
    }
  }

  return bytes.map((byte) => String.fromCharCode(byte)).join("");
};

export const getSupabaseKeyKind = (key: string): SupabaseKeyKind => {
  if (key.startsWith("sb_publishable_")) return "publishable";
  if (key.startsWith("sb_secret_")) return "secret";

  const encodedPayload = key.split(".")[1];
  if (!encodedPayload) return "invalid";

  try {
    const base64 = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
    const decodedPayload = decodeBase64(base64);
    if (!decodedPayload) return "invalid";

    const role = JSON.parse(decodedPayload).role;
    if (role === "anon") return "anon";
    if (role === "service_role") return "secret";
  } catch {
    return "invalid";
  }

  return "invalid";
};
