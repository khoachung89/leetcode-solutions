public class Solution
{
    public long[] Distance(int[] nums)
    {
        var positions = new Dictionary<int, List<int>>();
        for (int i = 0; i < nums.Length; i++)
        {
            if (!positions.TryGetValue(nums[i], out var list))
            {
                list = new List<int>();
                positions[nums[i]] = list;
            }
            list.Add(i);
        }
        var ans = new long[nums.Length];
        foreach (var idx in positions.Values)
        {
            long total = 0;
            foreach (int i in idx) total += i;
            int m = idx.Count;
            long leftSum = 0; // sum of the indices before idx[t]
            for (int t = 0; t < m; t++)
            {
                long i = idx[t];
                long left = i * t - leftSum;
                long right = total - leftSum - i - i * (m - t - 1);
                ans[idx[t]] = left + right;
                leftSum += i;
            }
        }
        return ans;
    }
}
