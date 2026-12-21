public class Solution
{
    public int MinimumOperations(int[] nums)
    {
        var seen = new HashSet<int>();
        for (int i = nums.Length - 1; i >= 0; i--)
        {
            // nums[0..i] must all be removed, three at a time
            if (!seen.Add(nums[i])) return i / 3 + 1;
        }
        return 0;
    }
}
