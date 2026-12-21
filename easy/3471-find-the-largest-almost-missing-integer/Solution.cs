public class Solution
{
    public int LargestInteger(int[] nums, int k)
    {
        int n = nums.Length;
        if (k == n) return nums.Max(); // the only window holds every value
        var cnt = new Dictionary<int, int>();
        foreach (int x in nums) cnt[x] = cnt.GetValueOrDefault(x) + 1;
        int best = -1;
        if (k == 1)
        {
            // each element is its own window: values seen exactly once
            foreach (var (x, c) in cnt) if (c == 1 && x > best) best = x;
            return best;
        }
        // 1 < k < n: only the two end elements can lie in a single window
        foreach (int x in new[] { nums[0], nums[n - 1] }) if (cnt[x] == 1 && x > best) best = x;
        return best;
    }
}
