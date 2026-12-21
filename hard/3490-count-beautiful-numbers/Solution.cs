public class Solution
{
    private int[] digits = Array.Empty<int>();
    private Dictionary<long, int> memo = new Dictionary<long, int>();

    public int BeautifulNumbers(int l, int r)
    {
        return Count(r) - Count(l - 1);
    }

    // how many x in [1, n] have digit product divisible by digit sum
    private int Count(int n)
    {
        if (n <= 0) return 0;
        digits = n.ToString().Select(c => c - '0').ToArray();
        memo = new Dictionary<long, int>();
        return Go(0, 0, 1, true, false);
    }

    // the number has started and every digit from pos on is free (0..9)
    private int Free(int pos, int total, long prod)
    {
        if (pos == digits.Length) return prod % total == 0 ? 1 : 0;
        long key = (prod * 100 + total) * 16 + pos;
        if (memo.TryGetValue(key, out int hit)) return hit;
        int res = 0;
        for (int d = 0; d <= 9; d++) res += Free(pos + 1, total + d, prod * d);
        memo[key] = res;
        return res;
    }

    private int Go(int pos, int total, long prod, bool tight, bool started)
    {
        if (pos == digits.Length) return started && prod % total == 0 ? 1 : 0;
        if (started && !tight) return Free(pos, total, prod);
        int limit = tight ? digits[pos] : 9;
        int res = 0;
        for (int d = 0; d <= limit; d++)
        {
            bool nt = tight && d == limit;
            if (!started && d == 0) res += Go(pos + 1, 0, 1, nt, false); // still a leading zero
            else res += Go(pos + 1, total + d, prod * d, nt, true);
        }
        return res;
    }
}
