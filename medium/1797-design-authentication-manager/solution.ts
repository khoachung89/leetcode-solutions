export class AuthenticationManager {
  private ttl: number;
  // tokenId -> expiry time; a Map keeps insertion order = order of expiry, because times only grow
  private tokens = new Map<string, number>();

  constructor(timeToLive: number) {
    this.ttl = timeToLive;
  }

  private evict(currentTime: number): void {
    // a token expiring at exactly currentTime counts as already expired
    for (const [token, expiry] of this.tokens) {
      if (expiry > currentTime) break;
      this.tokens.delete(token);
    }
  }

  generate(tokenId: string, currentTime: number): void {
    this.evict(currentTime);
    this.tokens.delete(tokenId);
    this.tokens.set(tokenId, currentTime + this.ttl);
  }

  renew(tokenId: string, currentTime: number): void {
    this.evict(currentTime);
    if (this.tokens.has(tokenId)) {
      // re-insert so it moves to the end: now the latest expiry
      this.tokens.delete(tokenId);
      this.tokens.set(tokenId, currentTime + this.ttl);
    }
  }

  countUnexpiredTokens(currentTime: number): number {
    this.evict(currentTime);
    return this.tokens.size;
  }
}
