public class Solution
{
    public int Rob(int[] nums)
    {
        int prev2 = 0; // best total up to house i-2
        int prev1 = 0; // best total up to house i-1
        foreach (int x in nums)
        {
            int cur = Math.Max(prev1, prev2 + x); // skip house i, or rob it on top of i-2
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}
