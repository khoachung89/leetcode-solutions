public class Solution
{
    public long MaximumTripletValue(int[] nums)
    {
        long best = 0;
        long maxI = 0;    // largest value seen so far (candidate nums[i])
        long maxDiff = 0; // largest nums[i] - nums[j] with i < j seen so far
        foreach (int x in nums)
        {
            best = Math.Max(best, maxDiff * x);   // x plays nums[k]
            maxDiff = Math.Max(maxDiff, maxI - x); // x plays nums[j]
            maxI = Math.Max(maxI, x);              // x plays nums[i]
        }
        return best;
    }
}
