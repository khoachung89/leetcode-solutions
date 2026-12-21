public class Solution
{
    public int CountMajoritySubarrays(int[] nums, int target)
    {
        int n = nums.Length;
        int ans = 0;
        for (int i = 0; i < n; i++)
        {
            int hits = 0;
            for (int j = i; j < n; j++)
            {
                if (nums[j] == target) hits++;
                // majority: strictly more than half of the j - i + 1 elements
                if (2 * hits > j - i + 1) ans++;
            }
        }
        return ans;
    }
}
