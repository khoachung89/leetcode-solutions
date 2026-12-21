public class Solution
{
    public bool HasIncreasingSubarrays(IList<int> nums, int k)
    {
        int prev = 0, cur = 0; // lengths of the previous and the current strictly increasing run
        for (int i = 0; i < nums.Count; i++)
        {
            if (i > 0 && nums[i] > nums[i - 1]) cur++;
            else
            {
                prev = cur;
                cur = 1;
            }
            if (cur >= 2 * k || Math.Min(prev, cur) >= k) return true;
        }
        return false;
    }
}
