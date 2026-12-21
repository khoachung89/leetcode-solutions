public class Solution
{
    private int[] digits = Array.Empty<int>();
    private int k;
    private Dictionary<int, int> memo = new Dictionary<int, int>();

    public int NumberOfBeautifulIntegers(int low, int high, int k)
    {
        this.k = k;
        return Count(high) - Count(low - 1);
    }

    // Beautiful integers in 1..n.
    private int Count(int n)
    {
        if (n <= 0) return 0;
        digits = n.ToString().Select(ch => ch - '0').ToArray();
        memo = new Dictionary<int, int>();
        return Go(0, 0, 0, false, true);
    }

    // diff = (#even digits) - (#odd digits); rem = value mod k so far.
    private int Go(int pos, int diff, int rem, bool started, bool tight)
    {
        if (pos == digits.Length) return started && diff == 0 && rem == 0 ? 1 : 0;
        int key = ((pos * 21 + diff + 10) * k + rem) * 2 + (started ? 1 : 0);
        if (!tight && memo.TryGetValue(key, out int cached)) return cached;
        int limit = tight ? digits[pos] : 9;
        int total = 0;
        for (int d = 0; d <= limit; d++)
        {
            bool nowStarted = started || d != 0;
            int nd = diff;
            if (nowStarted) nd += d % 2 == 0 ? 1 : -1;
            total += Go(pos + 1, nd, (rem * 10 + d) % k, nowStarted, tight && d == limit);
        }
        if (!tight) memo[key] = total;
        return total;
    }
}
