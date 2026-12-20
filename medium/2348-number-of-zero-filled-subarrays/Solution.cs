public class Solution
{
    public long ZeroFilledSubarray(int[] nums)
    {
        long total = 0;
        int run = 0;
        foreach (int x in nums)
        {
            run = x == 0 ? run + 1 : 0;
            total += run; // zero subarrays that end here
        }
        return total;
    }
}
