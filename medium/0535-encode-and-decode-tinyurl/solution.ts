// LeetCode's TS form is two plain functions sharing state.
const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PREFIX = "http://tinyurl.com/";
const byCode = new Map<string, string>(); // short code -> long URL
const byUrl = new Map<string, string>(); // long URL -> short code, so the same URL keeps one code

/**
 * Encodes a URL to a shortened URL.
 */
export function encode(longUrl: string): string {
  if (!byUrl.has(longUrl)) {
    // The code is the URL's sequence number written in base 62: unique and as short as possible.
    let n = byCode.size;
    let code = "";
    do {
      code = ALPHABET[n % 62] + code;
      n = Math.floor(n / 62);
    } while (n > 0);
    byUrl.set(longUrl, code);
    byCode.set(code, longUrl);
  }
  return PREFIX + byUrl.get(longUrl)!;
}

/**
 * Decodes a shortened URL to its original URL.
 */
export function decode(shortUrl: string): string {
  return byCode.get(shortUrl.slice(PREFIX.length))!;
}
