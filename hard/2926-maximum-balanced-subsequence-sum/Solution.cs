public class Solution
{
    public long MaxBalancedSubsequenceSum(int[] nums)
    {
        int n = nums.Length;
        // Balanced: consecutive picks i < j need nums[i] - i <= nums[j] - j.
        var keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = (long)nums[i] - i;
        var sorted = keys.Distinct().OrderBy(x => x).ToArray();
        int m = sorted.Length;
        var tree = new long[m + 1]; // Fenwick tree of prefix maxima
        Array.Fill(tree, long.MinValue);
        long answer = long.MinValue;
        for (int i = 0; i < n; i++)
        {
            int pos = Array.BinarySearch(sorted, keys[i]) + 1;
            long best = long.MinValue;
            for (int p = pos; p > 0; p -= p & -p) best = Math.Max(best, tree[p]);
            // Best sum ending here: nums[i] alone, or after the best compatible chain.
            long cur = nums[i] + Math.Max(0L, best);
            for (int p = pos; p <= m; p += p & -p) if (tree[p] < cur) tree[p] = cur;
            answer = Math.Max(answer, cur);
        }
        return answer;
    }
}
