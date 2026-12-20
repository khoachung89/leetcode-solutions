public class Solution
{
    public int NumberOfArrays(int[] differences, int lower, int upper)
    {
        // Fix the first value at 0 and track the lowest and highest prefix sums.
        long cur = 0, lo = 0, hi = 0;
        foreach (int d in differences)
        {
            cur += d;
            lo = Math.Min(lo, cur);
            hi = Math.Max(hi, cur);
            if (hi - lo > (long)upper - lower) return 0;
        }
        return (int)((long)upper - lower - (hi - lo) + 1);
    }
}
