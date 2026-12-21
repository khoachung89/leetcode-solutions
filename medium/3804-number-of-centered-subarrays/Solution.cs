public class Solution
{
    public int CenteredSubarrays(int[] nums)
    {
        int n = nums.Length, count = 0;
        for (int i = 0; i < n; i++)
        {
            var values = new HashSet<long>();
            long total = 0;
            for (int j = i; j < n; j++)
            {
                values.Add(nums[j]);
                total += nums[j];
                if (values.Contains(total)) count++;
            }
        }
        return count;
    }
}
