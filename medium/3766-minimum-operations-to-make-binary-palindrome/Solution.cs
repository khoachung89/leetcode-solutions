public class Solution
{
    private static readonly long[] Pals = BuildPalindromes();

    // Every binary palindrome below 2^32, in increasing order (0 included).
    private static long[] BuildPalindromes()
    {
        var res = new List<long> { 0 };
        for (int len = 1; len <= 32; len++)
        {
            int half = (len + 1) / 2;
            for (long h = 1L << (half - 1); h < (1L << half); h++)
            {
                // The leading half starts with a 1; mirror it (without its last bit when len is odd).
                long v = h;
                long t = len % 2 == 0 ? h : h >> 1;
                for (int i = 0; i < len / 2; i++)
                {
                    v = (v << 1) | (t & 1);
                    t >>= 1;
                }
                res.Add(v);
            }
        }
        return res.ToArray();
    }

    public int[] MinOperations(int[] nums)
    {
        var res = new int[nums.Length];
        for (int q = 0; q < nums.Length; q++)
        {
            long x = nums[q];
            int lo = 0, hi = Pals.Length - 1; // first palindrome >= x
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (Pals[mid] >= x) hi = mid; else lo = mid + 1;
            }
            long best = Pals[lo] - x;
            if (lo > 0) best = Math.Min(best, x - Pals[lo - 1]);
            res[q] = (int)best;
        }
        return res;
    }
}
