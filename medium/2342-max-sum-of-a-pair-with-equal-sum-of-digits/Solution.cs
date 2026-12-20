public class Solution
{
    public int MaximumSum(int[] nums)
    {
        var best = new int[82]; // digit sum (at most 81) -> largest value seen so far, 0 = none
        int ans = -1;
        foreach (int x in nums)
        {
            int s = 0;
            for (int y = x; y > 0; y /= 10) s += y % 10;
            if (best[s] > 0) ans = Math.Max(ans, best[s] + x);
            best[s] = Math.Max(best[s], x);
        }
        return ans;
    }
}
