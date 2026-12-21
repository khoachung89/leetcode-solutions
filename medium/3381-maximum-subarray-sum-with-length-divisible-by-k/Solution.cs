public class Solution
{
    public long MaxSubarraySum(int[] nums, int k)
    {
        var minPre = new long[k]; // smallest prefix sum at each index mod k
        Array.Fill(minPre, long.MaxValue);
        minPre[0] = 0;
        long pre = 0, best = long.MinValue;
        for (int i = 1; i <= nums.Length; i++)
        {
            pre += nums[i - 1];
            int r = i % k;
            if (minPre[r] != long.MaxValue) best = Math.Max(best, pre - minPre[r]);
            minPre[r] = Math.Min(minPre[r], pre);
        }
        return best;
    }
}
