// LeetCode's JS form is two plain functions sharing state; the harness calls them as
// decode(encode(url)) when the class Codec is not exported.
const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PREFIX = "http://tinyurl.com/";
const byCode = new Map(); // short code -> long URL
const byUrl = new Map(); // long URL -> short code, so the same URL keeps one code

/**
 * Encodes a URL to a shortened URL.
 *
 * @param {string} longUrl
 * @return {string}
 */
var encode = function (longUrl) {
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
  return PREFIX + byUrl.get(longUrl);
};

/**
 * Decodes a shortened URL to its original URL.
 *
 * @param {string} shortUrl
 * @return {string}
 */
var decode = function (shortUrl) {
  return byCode.get(shortUrl.slice(PREFIX.length));
};

module.exports = { encode, decode };
