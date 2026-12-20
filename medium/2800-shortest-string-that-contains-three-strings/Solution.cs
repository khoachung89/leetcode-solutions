public class Solution
{
    // Shortest string that starts with s and contains t.
    private static string Merge(string s, string t)
    {
        if (s.Contains(t, StringComparison.Ordinal)) return s;
        for (int k = Math.Min(s.Length, t.Length); k > 0; k--)
        {
            if (string.CompareOrdinal(s, s.Length - k, t, 0, k) == 0) return s + t.Substring(k);
        }
        return s + t;
    }

    public string MinimumString(string a, string b, string c)
    {
        var orders = new[]
        {
            new[] { a, b, c }, new[] { a, c, b }, new[] { b, a, c },
            new[] { b, c, a }, new[] { c, a, b }, new[] { c, b, a },
        };
        string best = null;
        foreach (var o in orders)
        {
            string cand = Merge(Merge(o[0], o[1]), o[2]);
            if (best == null || cand.Length < best.Length ||
                (cand.Length == best.Length && string.CompareOrdinal(cand, best) < 0))
            {
                best = cand;
            }
        }
        return best;
    }
}
