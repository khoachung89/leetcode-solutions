public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        // each operation lowers the sum by exactly 1, so remove the remainder
        long sum = 0;
        foreach (int v in nums) sum += v;
        return (int)(sum % k);
    }
}
