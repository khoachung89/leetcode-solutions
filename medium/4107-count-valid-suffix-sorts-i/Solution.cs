public class Solution
{
    public int CountSuffix(int[] nums, int[] target)
    {
        int n = nums.Length;
        var cnt = new Dictionary<int, int>();
        for (int i = 0; i < n; i++)
        {
            cnt[nums[i]] = cnt.GetValueOrDefault(nums[i]) + 1;
            cnt[target[i]] = cnt.GetValueOrDefault(target[i]) - 1;
        }
        foreach (var v in cnt.Values) if (v != 0) return 0;
        int lcp = 0;
        while (lcp < n && nums[lcp] == target[lcp]) lcp++;
        int hi = Math.Min(lcp, n - 1);
        int lo = n - 1;
        while (lo > 0 && target[lo - 1] >= target[lo]) lo--;
        return Math.Max(0, hi - lo + 1);
    }
}
