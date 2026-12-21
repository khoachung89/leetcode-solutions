public class Solution
{
    public int MinimumOperations(string num)
    {
        int n = num.Length;
        // Fallback: delete everything (n) or keep a single '0' (n - 1).
        int best = num.Contains('0') ? n - 1 : n;
        foreach (string p in new[] { "00", "25", "50", "75" })
        {
            int j = num.LastIndexOf(p[1]);
            if (j <= 0) continue;
            int i = num.LastIndexOf(p[0], j - 1);
            // keep num[0..i] and num[j]; delete the rest
            if (i >= 0) best = Math.Min(best, n - i - 2);
        }
        return best;
    }
}
