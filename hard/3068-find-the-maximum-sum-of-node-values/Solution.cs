public class Solution
{
    public long MaximumValueSum(int[] nums, int k, int[][] edges)
    {
        // along a path, operations cancel on inner nodes: any even-size set of nodes can be flipped
        long total = 0;
        int flips = 0;
        long minLoss = long.MaxValue;
        foreach (int x in nums)
        {
            int y = x ^ k;
            total += Math.Max(x, y);
            if (y > x) flips++;
            minLoss = Math.Min(minLoss, Math.Abs((long)x - y));
        }
        return flips % 2 == 1 ? total - minLoss : total;
    }
}
