public class Solution
{
    public int SumOfSquares(int[] nums)
    {
        int n = nums.Length;
        int total = 0;
        // positions are 1-based: position i is special when it divides n
        for (int i = 1; i <= n; i++)
        {
            if (n % i == 0) total += nums[i - 1] * nums[i - 1];
        }
        return total;
    }
}
