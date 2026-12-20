public class Solution
{
    public int CombinationSum4(int[] nums, int target)
    {
        // ways[t]: number of ordered sequences of nums that add up to t.
        // Intermediate counts may overflow; wrapping arithmetic keeps them right modulo 2^32,
        // and the final answer fits in an int, so it comes out exact.
        var ways = new int[target + 1];
        ways[0] = 1;
        for (int t = 1; t <= target; t++)
        {
            foreach (int x in nums)
            {
                if (x <= t) ways[t] = unchecked(ways[t] + ways[t - x]); // sequences whose last element is x
            }
        }
        return ways[target];
    }
}
