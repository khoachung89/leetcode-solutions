public class Solution
{
    public int FindMaxConsecutiveOnes(int[] nums)
    {
        int best = 0, run = 0;
        foreach (int x in nums)
        {
            run = x == 1 ? run + 1 : 0; // extend the run or reset it
            best = Math.Max(best, run);
        }
        return best;
    }
}
