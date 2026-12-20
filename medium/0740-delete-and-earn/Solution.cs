public class Solution
{
    public int DeleteAndEarn(int[] nums)
    {
        int m = nums.Max();
        var points = new int[m + 1]; // points[v] = total gained by taking every v
        foreach (int x in nums) points[x] += x;
        int take = 0, skip = 0; // best totals with value v taken / not taken
        for (int v = 0; v <= m; v++)
        {
            (take, skip) = (skip + points[v], Math.Max(take, skip));
        }
        return Math.Max(take, skip);
    }
}
