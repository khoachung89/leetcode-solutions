class Encrypter {
  /**
   * @param {character[]} keys
   * @param {string[]} values
   * @param {string[]} dictionary
   */
  constructor(keys, values, dictionary) {
    this.code = new Map();
    for (let i = 0; i < keys.length; i++) this.code.set(keys[i], values[i]);
    // decrypting = counting dictionary words whose encryption is word2, so encrypt them all once
    this.counts = new Map();
    for (const word of dictionary) {
      const enc = this.encrypt(word);
      if (enc) this.counts.set(enc, (this.counts.get(enc) || 0) + 1);
    }
  }

  /**
   * @param {string} word1
   * @return {string}
   */
  encrypt(word1) {
    const parts = [];
    for (const ch of word1) {
      const v = this.code.get(ch);
      if (v === undefined) return "";
      parts.push(v);
    }
    return parts.join("");
  }

  /**
   * @param {string} word2
   * @return {number}
   */
  decrypt(word2) {
    return this.counts.get(word2) || 0;
  }
}

module.exports = { Encrypter };
