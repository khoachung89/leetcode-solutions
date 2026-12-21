public class Solution
{
    // A valid subarray runs from one occurrence of a value to the next occurrence of the
    // same value, so a value with c occurrences gives c - 1 of them.
    public int CountSubarrays(int[] nums)
    {
        return nums.Length - new HashSet<int>(nums).Count;
    }
}
