public class Solution
{
    public int FindMaxK(int[] nums)
    {
        var seen = new HashSet<int>(nums);
        int best = -1;
        foreach (int x in nums)
        {
            if (x > best && seen.Contains(-x)) best = x;
        }
        return best;
    }
}
