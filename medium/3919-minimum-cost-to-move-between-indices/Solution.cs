public class Solution
{
    public int[] MinCost(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        // closest[i]: the adjacent index with the smaller gap (ties go to i - 1)
        var closest = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (i == 0) closest[i] = 1;
            else if (i == n - 1) closest[i] = n - 2;
            else closest[i] = (long)nums[i] - nums[i - 1] <= (long)nums[i + 1] - nums[i] ? i - 1 : i + 1;
        }
        // right / left: prefix costs of crossing each gap to the right / to the left
        var right = new long[n];
        var left = new long[n];
        for (int i = 0; i + 1 < n; i++)
        {
            long gap = (long)nums[i + 1] - nums[i];
            right[i + 1] = right[i] + (closest[i] == i + 1 ? 1 : gap);
            left[i + 1] = left[i] + (closest[i + 1] == i ? 1 : gap);
        }
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1];
            ans[q] = (int)(l <= r ? right[r] - right[l] : left[l] - left[r]);
        }
        return ans;
    }
}
