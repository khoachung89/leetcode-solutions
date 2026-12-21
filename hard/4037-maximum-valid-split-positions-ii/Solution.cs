public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    // smallest x in [lo, hi] with ok(x), ok monotone false..true
    private static int FirstTrue(int lo, int hi, Func<int, bool> ok)
    {
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (ok(mid)) hi = mid; else lo = mid + 1;
        }
        return lo;
    }

    // largest x in [lo, hi] with ok(x), ok monotone true..false
    private static int LastTrue(int lo, int hi, Func<int, bool> ok)
    {
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (ok(mid)) lo = mid; else hi = mid - 1;
        }
        return lo;
    }

    public int MaxValidSplits(int[] nums)
    {
        int n = nums.Length;
        var pre = new int[n];
        var suf = new int[n];
        int g = 0;
        for (int i = 0; i < n; i++) pre[i] = g = Gcd(g, nums[i]);
        g = 0;
        for (int i = n - 1; i >= 0; i--) suf[i] = g = Gcd(g, nums[i]);

        // sparse table for range gcd
        var table = new List<int[]> { (int[])nums.Clone() };
        for (int span = 1; 2 * span <= n; span *= 2)
        {
            var prev = table[table.Count - 1];
            var row = new int[n - 2 * span + 1];
            for (int i = 0; i < row.Length; i++) row[i] = Gcd(prev[i], prev[i + span]);
            table.Add(row);
        }
        int RangeGcd(int lo, int hi)
        {
            int lvl = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)(hi - lo + 1));
            var row = table[lvl];
            return Gcd(row[lo], row[hi - (1 << lvl) + 1]);
        }

        // no removal: valid splits have gcd G on both sides
        int G = pre[n - 1];
        int best = Math.Max(0, LastTrue(0, n - 1, p => suf[p] == G) - FirstTrue(0, n - 1, p => pre[p] == G));

        for (int j = 0; j < n; j++)
        {
            int left = j > 0 ? pre[j - 1] : 0;
            int right = j < n - 1 ? suf[j + 1] : 0;
            int g2 = Gcd(left, right);
            // first kept index whose prefix gcd (without j) is already g2
            int L = j > 0 && left == g2
                ? FirstTrue(0, j - 1, p => pre[p] == g2)
                : FirstTrue(j + 1, n - 1, q => Gcd(left, RangeGcd(j + 1, q)) == g2);
            // last kept index whose suffix gcd (without j) is still g2
            int S = j < n - 1 && right == g2
                ? LastTrue(j + 1, n - 1, p => suf[p] == g2)
                : LastTrue(0, j - 1, q => Gcd(RangeGcd(q, j - 1), right) == g2);
            int nl = L < j ? L : L - 1;
            int ns = S < j ? S : S - 1;
            best = Math.Max(best, ns - nl);
        }
        return best;
    }
}
