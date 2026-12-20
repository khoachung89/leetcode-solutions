public class Solution
{
    public int MinimumOperations(int[] nums)
    {
        var (e1, ec1, ec2) = TopTwo(nums, 0);
        var (o1, oc1, oc2) = TopTwo(nums, 1);
        int n = nums.Length;
        if (e1 != o1) return n - ec1 - oc1;
        // Same favourite value on both sides: one side must settle for its runner-up.
        return n - Math.Max(ec1 + oc2, ec2 + oc1);
    }

    // Most frequent value of positions start, start+2, ... with its count, and the runner-up count
    // (value 0 never occurs, so it serves as a dummy).
    private static (int Value, int First, int Second) TopTwo(int[] nums, int start)
    {
        var cnt = new Dictionary<int, int>();
        for (int i = start; i < nums.Length; i += 2)
            cnt[nums[i]] = cnt.GetValueOrDefault(nums[i]) + 1;
        int value = 0, first = 0, second = 0;
        foreach (var (v, c) in cnt)
        {
            if (c > first) { second = first; first = c; value = v; }
            else if (c > second) second = c;
        }
        return (value, first, second);
    }
}
