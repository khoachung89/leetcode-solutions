export class Encrypter {
  private code = new Map<string, string>();
  private counts = new Map<string, number>();

  constructor(keys: string[], values: string[], dictionary: string[]) {
    for (let i = 0; i < keys.length; i++) this.code.set(keys[i], values[i]);
    // decrypting = counting dictionary words whose encryption is word2, so encrypt them all once
    for (const word of dictionary) {
      const enc = this.encrypt(word);
      if (enc) this.counts.set(enc, (this.counts.get(enc) || 0) + 1);
    }
  }

  encrypt(word1: string): string {
    const parts: string[] = [];
    for (const ch of word1) {
      const v = this.code.get(ch);
      if (v === undefined) return "";
      parts.push(v);
    }
    return parts.join("");
  }

  decrypt(word2: string): number {
    return this.counts.get(word2) || 0;
  }
}
