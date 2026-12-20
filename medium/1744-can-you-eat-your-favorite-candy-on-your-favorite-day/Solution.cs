public class Solution
{
    public bool[] CanEat(int[] candiesCount, int[][] queries)
    {
        // pre[t] = number of candies of all types before type t
        var pre = new long[candiesCount.Length + 1];
        for (int i = 0; i < candiesCount.Length; i++) pre[i + 1] = pre[i] + candiesCount[i];
        var ans = new bool[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int t = queries[q][0];
            long day = queries[q][1], cap = queries[q][2];
            // eaten by the end of `day`: between day + 1 and (day + 1) * cap candies
            ans[q] = day + 1 <= pre[t + 1] && (day + 1) * cap > pre[t];
        }
        return ans;
    }
}
