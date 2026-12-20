public class Solution
{
    public int CountElements(int[] nums)
    {
        int lo = int.MaxValue, hi = int.MinValue;
        foreach (int x in nums)
        {
            lo = Math.Min(lo, x);
            hi = Math.Max(hi, x);
        }
        // An element has something smaller and something larger exactly when
        // it is neither the minimum nor the maximum.
        int count = 0;
        foreach (int x in nums) if (x > lo && x < hi) count++;
        return count;
    }
}
