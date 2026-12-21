public class Solution
{
    public long MaximumScore(int[] nums, int k)
    {
        // Some optimal partition has a cut right before or right after the global
        // minimum, so try both linear rotations.
        int n = nums.Length, p = 0;
        for (int i = 1; i < n; i++) if (nums[i] < nums[p]) p = i;
        var a = new long[n];
        var b = new long[n];
        for (int i = 0; i < n; i++)
        {
            a[i] = nums[(p + i) % n];
            b[i] = nums[(p + 1 + i) % n];
        }
        return Math.Max(Linear(a, k), Linear(b, k));
    }

    // at most k index-disjoint pairs i < j maximising sum |arr[j] - arr[i]|
    private static long Linear(long[] arr, int k)
    {
        const long NEG = long.MinValue / 4;
        var free = new long[k + 1];
        var up = new long[k + 1];
        var down = new long[k + 1];
        Array.Fill(free, NEG);
        Array.Fill(up, NEG);
        Array.Fill(down, NEG);
        free[0] = 0;
        var nf = new long[k + 1];
        foreach (long x in arr)
        {
            Array.Copy(free, nf, k + 1);
            for (int t = 0; t < k; t++)
            {
                if (up[t] != NEG && up[t] + x > nf[t + 1]) nf[t + 1] = up[t] + x;
                if (down[t] != NEG && down[t] - x > nf[t + 1]) nf[t + 1] = down[t] - x;
            }
            for (int t = 0; t < k; t++)
            {
                long f = free[t];
                if (f == NEG) continue;
                if (f - x > up[t]) up[t] = f - x;
                if (f + x > down[t]) down[t] = f + x;
            }
            (free, nf) = (nf, free);
        }
        long best = 0;
        foreach (long v in free) if (v > best) best = v;
        return best;
    }
}
