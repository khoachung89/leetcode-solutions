public class Solution
{
    public long MinCost(int[] nums, int[] cost)
    {
        // The cost as a function of the target is convex and piecewise linear;
        // its minimum is at a weighted median of nums with weights cost.
        int n = nums.Length;
        var idx = Enumerable.Range(0, n).ToArray();
        Array.Sort(idx, (a, b) => nums[a].CompareTo(nums[b]));
        long total = 0;
        foreach (int c in cost) total += c;
        long acc = 0;
        long target = nums[idx[n - 1]];
        foreach (int i in idx)
        {
            acc += cost[i];
            if (2 * acc >= total)
            {
                target = nums[i];
                break;
            }
        }
        long answer = 0;
        for (int i = 0; i < n; i++) answer += Math.Abs(nums[i] - target) * cost[i];
        return answer;
    }
}
