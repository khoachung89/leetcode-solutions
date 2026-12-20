public class Solution
{
    public int[] MinDifference(int[] nums, int[][] queries)
    {
        const int MAXV = 100, W = MAXV + 1;
        int n = nums.Length;
        // pre[i * W + v] = how many times value v occurs in nums[0..i-1]
        var pre = new int[(n + 1) * W];
        for (int i = 0; i < n; i++)
        {
            Array.Copy(pre, i * W, pre, (i + 1) * W, W);
            pre[(i + 1) * W + nums[i]]++;
        }
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int hi = (queries[q][1] + 1) * W, lo = queries[q][0] * W;
            int best = int.MaxValue, last = -1; // previous value present in the range
            for (int v = 1; v <= MAXV; v++)
            {
                if (pre[hi + v] - pre[lo + v] > 0)
                {
                    if (last != -1 && v - last < best) best = v - last;
                    last = v;
                }
            }
            ans[q] = best == int.MaxValue ? -1 : best;
        }
        return ans;
    }
}
