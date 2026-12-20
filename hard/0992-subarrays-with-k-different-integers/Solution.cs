public class Solution
{
    public int SubarraysWithKDistinct(int[] nums, int k)
    {
        // exactly(k) = atMost(k) - atMost(k - 1)
        return AtMost(nums, k) - AtMost(nums, k - 1);
    }

    /// <summary>Number of subarrays with at most k distinct values.</summary>
    private static int AtMost(int[] nums, int k)
    {
        var count = new Dictionary<int, int>();
        int left = 0, total = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            count[nums[right]] = count.GetValueOrDefault(nums[right]) + 1;
            while (count.Count > k)
            {
                // shrink until the window is valid again
                int y = nums[left++];
                if (--count[y] == 0) count.Remove(y);
            }
            total += right - left + 1; // every start in [left, right] works for this end
        }
        return total;
    }
}
