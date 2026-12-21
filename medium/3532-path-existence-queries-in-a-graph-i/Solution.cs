public class Solution
{
    public bool[] PathExistenceQueries(int n, int[] nums, int maxDiff, int[][] queries)
    {
        // nums is sorted, so a component is a maximal run with small consecutive gaps
        var comp = new int[n];
        for (int i = 1; i < n; i++) comp[i] = comp[i - 1] + (nums[i] - nums[i - 1] > maxDiff ? 1 : 0);
        var ans = new bool[queries.Length];
        for (int q = 0; q < queries.Length; q++) ans[q] = comp[queries[q][0]] == comp[queries[q][1]];
        return ans;
    }
}
