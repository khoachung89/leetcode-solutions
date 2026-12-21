public class Solution
{
    public long BeautifulSubstrings(string s, int k)
    {
        int d = 1;
        while ((d * d) % k != 0) d++;
        int step = 2 * d, n = s.Length;
        var seen = new Dictionary<long, int>(); // key (balance + n) * step + (i mod step)
        long KeyOf(int bal, int r) => (long)(bal + n) * step + r;
        seen[KeyOf(0, 0)] = 1;
        int balance = 0;
        long total = 0;
        for (int i = 1; i <= n; i++)
        {
            balance += "aeiou".IndexOf(s[i - 1]) >= 0 ? 1 : -1;
            long key = KeyOf(balance, i % step);
            seen.TryGetValue(key, out int c);
            total += c;
            seen[key] = c + 1;
        }
        return total;
    }
}
