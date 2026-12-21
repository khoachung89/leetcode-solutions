public class Solution
{
    public int MinOperations(IList<int> nums, int k)
    {
        var seen = new HashSet<int>();
        int ops = 0;
        for (int i = nums.Count - 1; i >= 0; i--)
        {
            ops++;
            if (nums[i] <= k)
            {
                seen.Add(nums[i]);
                if (seen.Count == k) return ops;
            }
        }
        return ops;
    }
}
