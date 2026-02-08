import { BAD_WORDS } from "./badWords";

export function containsBadWords(text: string) {
  const normalized = text.toLowerCase();

  return BAD_WORDS.some((word) => {
    const pattern = new RegExp(`\\b${word}\\b`, "i");
    return pattern.test(normalized);
  });
}
