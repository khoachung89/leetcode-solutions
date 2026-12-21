public class Solution
{
    public int MinimumOperations(int[] nums)
    {
        // remainder 1 or 2 is always one step from a multiple of 3
        int ops = 0;
        foreach (int x in nums) if (x % 3 != 0) ops++;
        return ops;
    }
}
