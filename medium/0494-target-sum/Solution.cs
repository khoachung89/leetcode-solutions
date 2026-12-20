public class Solution
{
    public int FindTargetSumWays(int[] nums, int target)
    {
        int total = nums.Sum();
        // P - N = target and P + N = total, so the plus-set must sum to (total + target) / 2
        if (Math.Abs(target) > total || (total + target) % 2 != 0) return 0;
        int goal = (total + target) / 2;
        var ways = new int[goal + 1];
        ways[0] = 1;
        foreach (int x in nums)
        {
            for (int s = goal; s >= x; s--) ways[s] += ways[s - x]; // backwards: each number used at most once
        }
        return ways[goal];
    }
}
