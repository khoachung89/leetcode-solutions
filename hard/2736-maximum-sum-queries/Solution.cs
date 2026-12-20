public class Solution
{
    public int[] MaximumSumQueries(int[] nums1, int[] nums2, int[][] queries)
    {
        int n = nums1.Length, m = queries.Length;
        var idx = Enumerable.Range(0, n).OrderByDescending(i => nums1[i]).ToArray();
        var order = Enumerable.Range(0, m).OrderByDescending(i => queries[i][0]).ToArray();
        var ys = new List<int>();   // increasing from bottom to top
        var sums = new List<int>(); // decreasing from bottom to top (sums stay below 2^31)
        var ans = new int[m];
        int j = 0;
        foreach (int qi in order)
        {
            int x = queries[qi][0], y = queries[qi][1];
            // Add every pair whose first value qualifies; keep only non-dominated ones.
            while (j < n && nums1[idx[j]] >= x)
            {
                int a = nums1[idx[j]], b = nums2[idx[j]];
                j++;
                while (sums.Count > 0 && sums[^1] <= a + b)
                {
                    ys.RemoveAt(ys.Count - 1);
                    sums.RemoveAt(sums.Count - 1);
                }
                if (ys.Count == 0 || ys[^1] < b)
                {
                    ys.Add(b);
                    sums.Add(a + b);
                }
            }
            int lo = 0, hi = ys.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (ys[mid] < y) lo = mid + 1;
                else hi = mid;
            }
            ans[qi] = lo < ys.Count ? sums[lo] : -1;
        }
        return ans;
    }
}
