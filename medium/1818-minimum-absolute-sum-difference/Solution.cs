public class Solution
{
    public int MinAbsoluteSumDiff(int[] nums1, int[] nums2)
    {
        const long MOD = 1_000_000_007;
        int n = nums1.Length;
        var sorted1 = (int[])nums1.Clone();
        Array.Sort(sorted1);
        long total = 0; // up to 1e10, needs 64 bits
        int bestGain = 0;
        for (int j = 0; j < n; j++)
        {
            int a = nums1[j], b = nums2[j];
            int d = Math.Abs(a - b);
            total += d;
            // Closest value to b among nums1: the neighbours of b's insertion point.
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (sorted1[mid] < b) lo = mid + 1;
                else hi = mid;
            }
            if (lo < n) bestGain = Math.Max(bestGain, d - (sorted1[lo] - b));
            if (lo > 0) bestGain = Math.Max(bestGain, d - (b - sorted1[lo - 1]));
        }
        return (int)((total - bestGain) % MOD);
    }
}
