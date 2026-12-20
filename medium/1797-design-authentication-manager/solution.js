class AuthenticationManager {
  /**
   * @param {number} timeToLive
   */
  constructor(timeToLive) {
    this.ttl = timeToLive;
    // tokenId -> expiry time; a Map keeps insertion order = order of expiry, because times only grow
    this.tokens = new Map();
  }

  evict(currentTime) {
    // a token expiring at exactly currentTime counts as already expired
    for (const [token, expiry] of this.tokens) {
      if (expiry > currentTime) break;
      this.tokens.delete(token);
    }
  }

  /**
   * @param {string} tokenId
   * @param {number} currentTime
   * @return {void}
   */
  generate(tokenId, currentTime) {
    this.evict(currentTime);
    this.tokens.delete(tokenId);
    this.tokens.set(tokenId, currentTime + this.ttl);
  }

  /**
   * @param {string} tokenId
   * @param {number} currentTime
   * @return {void}
   */
  renew(tokenId, currentTime) {
    this.evict(currentTime);
    if (this.tokens.has(tokenId)) {
      // re-insert so it moves to the end: now the latest expiry
      this.tokens.delete(tokenId);
      this.tokens.set(tokenId, currentTime + this.ttl);
    }
  }

  /**
   * @param {number} currentTime
   * @return {number}
   */
  countUnexpiredTokens(currentTime) {
    this.evict(currentTime);
    return this.tokens.size;
  }
}

module.exports = { AuthenticationManager };
