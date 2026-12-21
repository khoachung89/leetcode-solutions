public class Solution
{
    public long MaximumStrength(int[] nums, int k)
    {
        const long NEG = long.MinValue / 4; // "impossible", far below any real value
        // done[j]: best value with j subarrays chosen among the elements seen so far
        // open[j]: best value where subarray j ends exactly at the current element
        var done = new long[k + 1];
        var open = new long[k + 1];
        Array.Fill(done, NEG);
        Array.Fill(open, NEG);
        done[0] = 0;
        foreach (int x in nums)
        {
            for (int j = k; j >= 1; j--) // downwards, so done[j - 1] is still the previous one
            {
                long weight = (long)(k - j + 1) * (j % 2 == 1 ? 1 : -1);
                long prev = Math.Max(open[j], done[j - 1]);
                // extend subarray j by x, or start subarray j at x
                open[j] = prev <= NEG ? NEG : prev + x * weight;
                done[j] = Math.Max(done[j], open[j]);
            }
        }
        return done[k];
    }
}
