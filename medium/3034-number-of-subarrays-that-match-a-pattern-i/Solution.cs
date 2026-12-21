public class Solution
{
    public int CountMatchingSubarrays(int[] nums, int[] pattern)
    {
        int m = pattern.Length, count = 0;
        for (int start = 0; start + m < nums.Length; start++)
        {
            bool ok = true;
            for (int k = 0; k < m && ok; k++)
            {
                int s = nums[start + k + 1].CompareTo(nums[start + k]);
                s = Math.Sign(s);
                if (s != pattern[k]) ok = false;
            }
            if (ok) count++;
        }
        return count;
    }
}
