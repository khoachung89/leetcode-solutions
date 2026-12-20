public class Solution
{
    public int MovesToMakeZigzag(int[] nums)
    {
        int n = nums.Length;
        var cost = new int[2];
        for (int i = 0; i < n; i++)
        {
            int left = i > 0 ? nums[i - 1] : int.MaxValue;
            int right = i + 1 < n ? nums[i + 1] : int.MaxValue;
            long need = (long)nums[i] - Math.Min(left, right) + 1;
            if (need > 0) cost[i % 2] += (int)need;
        }
        return Math.Min(cost[0], cost[1]);
    }
}
