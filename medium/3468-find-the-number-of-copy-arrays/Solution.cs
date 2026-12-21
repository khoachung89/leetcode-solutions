public class Solution
{
    public int CountArrays(int[] original, int[][] bounds)
    {
        // copy[i] = copy[0] + (original[i] - original[0]); intersect the ranges for copy[0].
        long lo = bounds[0][0], hi = bounds[0][1];
        for (int i = 1; i < original.Length; i++)
        {
            long shift = (long)original[i] - original[0];
            lo = Math.Max(lo, bounds[i][0] - shift);
            hi = Math.Min(hi, bounds[i][1] - shift);
        }
        return (int)Math.Max(0, hi - lo + 1);
    }
}
