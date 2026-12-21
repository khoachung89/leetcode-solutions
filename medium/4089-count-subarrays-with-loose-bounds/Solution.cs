public class Solution
{
    public long CountSubarrays(int[] nums, int minK, int maxK)
    {
        // a run of L in-range values ending at i adds L subarrays that end at i
        long total = 0;
        long run = 0;
        foreach (int x in nums)
        {
            if (x >= minK && x <= maxK)
            {
                run++;
                total += run;
            }
            else run = 0;
        }
        return total;
    }
}
