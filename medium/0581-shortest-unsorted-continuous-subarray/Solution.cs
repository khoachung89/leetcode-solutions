public class Solution
{
    public int FindUnsortedSubarray(int[] nums)
    {
        int n = nums.Length;
        // Right edge: last index smaller than the maximum seen before it.
        int hi = -1;
        long runMax = long.MinValue;
        for (int i = 0; i < n; i++)
        {
            if (nums[i] < runMax) hi = i;
            else runMax = nums[i];
        }
        if (hi == -1) return 0; // already sorted
        // Left edge: last index (scanning leftwards) larger than the minimum after it.
        int lo = 0;
        long runMin = long.MaxValue;
        for (int i = n - 1; i >= 0; i--)
        {
            if (nums[i] > runMin) lo = i;
            else runMin = nums[i];
        }
        return hi - lo + 1;
    }
}
