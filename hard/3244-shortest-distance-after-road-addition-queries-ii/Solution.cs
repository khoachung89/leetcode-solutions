public class Solution
{
    public int[] ShortestDistanceAfterQueries(int n, int[][] queries)
    {
        // nxt[i]: the city the current shortest path goes to after i; 0 marks a skipped city.
        var nxt = new int[n - 1];
        for (int i = 0; i < n - 1; i++) nxt[i] = i + 1;
        int edges = n - 1;
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int u = queries[q][0], v = queries[q][1];
            if (nxt[u] != 0 && nxt[u] < v)
            {
                int i = nxt[u];
                while (i < v)
                {
                    edges--;
                    int j = nxt[i];
                    nxt[i] = 0;
                    i = j;
                }
                nxt[u] = v;
            }
            answer[q] = edges;
        }
        return answer;
    }
}
