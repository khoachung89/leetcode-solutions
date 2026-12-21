public class Solution
{
    public int MinOperations(int[] nums)
    {
        var seen = new HashSet<int>();
        for (int i = nums.Length - 1; i >= 0; i--)
        {
            if (!seen.Add(nums[i])) return i / 3 + 1; // index i must be removed
        }
        return 0;
    }
}
