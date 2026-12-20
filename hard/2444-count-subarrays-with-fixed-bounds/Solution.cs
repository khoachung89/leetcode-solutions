public class Solution
{
    public long CountSubarrays(int[] nums, int minK, int maxK)
    {
        int bad = -1, lastMin = -1, lastMax = -1;
        long count = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (x < minK || x > maxK) bad = i; // no valid subarray may contain i
            if (x == minK) lastMin = i;
            if (x == maxK) lastMax = i;
            // Valid subarrays ending at i start after `bad` and at or before
            // both the latest minK and the latest maxK.
            count += Math.Max(0, Math.Min(lastMin, lastMax) - bad);
        }
        return count;
    }
}
