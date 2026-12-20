class Codec:
    ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    PREFIX = "http://tinyurl.com/"

    def __init__(self):
        self.by_code = {}  # short code -> long URL
        self.by_url = {}  # long URL -> short code, so the same URL keeps one code

    def encode(self, longUrl: str) -> str:
        """Encodes a URL to a shortened URL."""
        if longUrl not in self.by_url:
            # The code is the URL's sequence number written in base 62: unique and as short as possible.
            n = len(self.by_code)
            code = ""
            while True:
                n, r = divmod(n, 62)
                code = self.ALPHABET[r] + code
                if n == 0:
                    break
            self.by_url[longUrl] = code
            self.by_code[code] = longUrl
        return self.PREFIX + self.by_url[longUrl]

    def decode(self, shortUrl: str) -> str:
        """Decodes a shortened URL to its original URL."""
        return self.by_code[shortUrl[len(self.PREFIX):]]
