public class Solution
{
    public int[] MaxSubsequence(int[] nums, int k)
    {
        // indexes of the k largest values, then put them back in their original order
        return Enumerable.Range(0, nums.Length)
            .OrderByDescending(i => nums[i])
            .Take(k)
            .OrderBy(i => i)
            .Select(i => nums[i])
            .ToArray();
    }
}
