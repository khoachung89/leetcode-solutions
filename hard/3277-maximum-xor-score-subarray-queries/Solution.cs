public class Solution
{
    public int[] MaximumSubarrayXor(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        // queries grouped by their left end
        var byLeft = new List<(int r, int qi)>[n];
        for (int i = 0; i < n; i++) byLeft[i] = new List<(int, int)>();
        for (int qi = 0; qi < queries.Length; qi++) byLeft[queries[qi][0]].Add((queries[qi][1], qi));

        // f[j]    = score of nums[i..j]   (score(i, j) = score(i, j-1) ^ score(i+1, j))
        // best[j] = max score over all subarrays inside nums[i..j]
        var f = new int[n];
        var best = new int[n];
        var answer = new int[queries.Length];
        for (int i = n - 1; i >= 0; i--)
        {
            f[i] = nums[i];
            best[i] = nums[i];
            for (int j = i + 1; j < n; j++)
            {
                f[j] = f[j - 1] ^ f[j]; // f[j] still holds row i+1 before the update
                best[j] = Math.Max(f[j], Math.Max(best[j - 1], best[j]));
            }
            foreach (var (r, qi) in byLeft[i]) answer[qi] = best[r];
        }
        return answer;
    }
}
