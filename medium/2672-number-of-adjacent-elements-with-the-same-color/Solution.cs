public class Solution
{
    public int[] ColorTheArray(int n, int[][] queries)
    {
        var colors = new int[n];
        int same = 0; // adjacent pairs with equal non-zero colors
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int i = queries[q][0], c = queries[q][1];
            int old = colors[i];
            foreach (int j in new[] { i - 1, i + 1 })
            {
                if (j < 0 || j >= n) continue;
                if (old != 0 && colors[j] == old) same--;
                if (colors[j] == c) same++;
            }
            colors[i] = c;
            ans[q] = same;
        }
        return ans;
    }
}
