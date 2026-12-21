public class Solution
{
    // All positive palindromes with 1..10 digits, split by parity and kept in increasing order.
    // Ten digits are enough: 1000000001 (odd) and 2000000002 (even) lie above 10^9.
    private static readonly long[][] Pals = Build();

    private static long[][] Build()
    {
        var even = new List<long>();
        var odd = new List<long>();
        for (int len = 1; len <= 10; len++)
        {
            int half = (len + 1) / 2;
            int from = (int)Math.Pow(10, half - 1), to = (int)Math.Pow(10, half);
            for (int first = from; first < to; first++)
            {
                string s = first.ToString();
                var rev = s.ToCharArray();
                Array.Reverse(rev);
                long p = long.Parse(s + new string(rev).Substring(len % 2));
                (p % 2 == 1 ? odd : even).Add(p);
            }
        }
        return new[] { even.ToArray(), odd.ToArray() };
    }

    public long MinOperations(int[] nums)
    {
        long total = 0;
        foreach (int x in nums)
        {
            long[] pals = Pals[x % 2]; // +-2 keeps the parity
            int lo = 0, hi = pals.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (pals[mid] < x) lo = mid + 1; else hi = mid;
            }
            long best = pals[lo] - x;
            if (lo > 0) best = Math.Min(best, x - pals[lo - 1]);
            total += best / 2;
        }
        return total;
    }
}
