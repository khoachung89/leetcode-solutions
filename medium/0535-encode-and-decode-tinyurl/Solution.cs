public class Codec
{
    private const string Alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private const string Prefix = "http://tinyurl.com/";
    private readonly Dictionary<string, string> byCode = new(); // short code -> long URL
    private readonly Dictionary<string, string> byUrl = new(); // long URL -> short code, so the same URL keeps one code

    // Encodes a URL to a shortened URL
    public string encode(string longUrl)
    {
        if (!byUrl.TryGetValue(longUrl, out var code))
        {
            // The code is the URL's sequence number written in base 62: unique and as short as possible.
            int n = byCode.Count;
            code = "";
            do
            {
                code = Alphabet[n % 62] + code;
                n /= 62;
            } while (n > 0);
            byUrl[longUrl] = code;
            byCode[code] = longUrl;
        }
        return Prefix + code;
    }

    // Decodes a shortened URL to its original URL.
    public string decode(string shortUrl) => byCode[shortUrl.Substring(Prefix.Length)];
}
