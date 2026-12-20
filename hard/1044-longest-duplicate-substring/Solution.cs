public class Solution
{
    private const long Mod = 1_000_000_007;
    private const long Base = 26;

    public string LongestDupSubstring(string s)
    {
        int lo = 1, hi = s.Length - 1; // binary search the largest length that has a duplicate
        int bestStart = 0, bestLen = 0;
        while (lo <= hi)
        {
            int mid = (lo + hi) / 2;
            int start = Find(s, mid);
            if (start >= 0)
            {
                bestStart = start;
                bestLen = mid;
                lo = mid + 1;
            }
            else
            {
                hi = mid - 1;
            }
        }
        return s.Substring(bestStart, bestLen);
    }

    // Start of some substring of this length that occurs twice, or -1.
    private static int Find(string s, int len)
    {
        int n = s.Length;
        long h = 0, high = 1; // high = Base^len % Mod: weight of the char leaving the window
        for (int i = 0; i < len; i++)
        {
            h = (h * Base + (s[i] - 'a')) % Mod;
            high = high * Base % Mod;
        }
        var seen = new Dictionary<long, List<int>> { [h] = new List<int> { 0 } };
        for (int start = 1; start + len <= n; start++)
        {
            h = (h * Base + (s[start + len - 1] - 'a') - (s[start - 1] - 'a') * high % Mod + Mod) % Mod;
            if (!seen.TryGetValue(h, out var bucket))
            {
                seen[h] = new List<int> { start };
                continue;
            }
            foreach (int prev in bucket)
            {
                // same hash: confirm with a real comparison
                if (string.CompareOrdinal(s, prev, s, start, len) == 0) return start;
            }
            bucket.Add(start);
        }
        return -1;
    }
}
