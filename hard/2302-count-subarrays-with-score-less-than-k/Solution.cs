public class Solution
{
    public long CountSubarrays(int[] nums, long k)
    {
        long total = 0, count = 0;
        int left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            total += nums[right];
            // shrink until the window's score is below k
            while (left <= right && total * (right - left + 1) >= k)
            {
                total -= nums[left];
                left++;
            }
            count += right - left + 1;
        }
        return count;
    }
}
