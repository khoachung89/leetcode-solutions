public class Solution
{
    public int CountValidSubarrays(int[] nums, int x)
    {
        int n = nums.Length;
        int count = 0;
        for (int left = 0; left < n; left++)
        {
            long total = 0;
            for (int right = left; right < n; right++)
            {
                total += nums[right];
                if (total % 10 != x) continue; // cheap test on the last digit first
                long first = total;
                while (first >= 10) first /= 10;
                if (first == x) count++;
            }
        }
        return count;
    }
}
