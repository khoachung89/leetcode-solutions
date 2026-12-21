public class Solution
{
    public int CountPartitions(int[] nums)
    {
        // left - right = total - 2 * left, which is even exactly when total is even.
        int total = nums.Sum();
        return total % 2 == 0 ? nums.Length - 1 : 0;
    }
}
