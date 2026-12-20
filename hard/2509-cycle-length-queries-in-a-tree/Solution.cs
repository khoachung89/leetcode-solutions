public class Solution
{
    public int[] CycleLengthQueries(int n, int[][] queries)
    {
        var answer = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int a = queries[i][0], b = queries[i][1], edges = 0;
            while (a != b)
            {
                // the larger label is never shallower, so lift it to its parent
                if (a > b) a >>= 1;
                else b >>= 1;
                edges++;
            }
            answer[i] = edges + 1; // the added edge closes the cycle
        }
        return answer;
    }
}
