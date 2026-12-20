public class Solution
{
    public int NumWays(string s)
    {
        const long MOD = 1_000_000_007;
        long n = s.Length;
        var ones = new List<int>();
        for (int i = 0; i < s.Length; i++) if (s[i] == '1') ones.Add(i);
        int total = ones.Count;
        // choose 2 of the n - 1 gaps between characters
        if (total == 0) return (int)((n - 1) * (n - 2) / 2 % MOD);
        if (total % 3 != 0) return 0;
        int k = total / 3;
        // the first cut lies between the k-th and (k+1)-th one, the second between the 2k-th and (2k+1)-th
        long first = ones[k] - ones[k - 1];
        long second = ones[2 * k] - ones[2 * k - 1];
        return (int)(first * second % MOD);
    }
}
