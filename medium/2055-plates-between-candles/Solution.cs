public class Solution
{
    public int[] PlatesBetweenCandles(string s, int[][] queries)
    {
        int n = s.Length;
        var plates = new int[n + 1];
        var left = new int[n];
        var right = new int[n];
        int last = -1;
        for (int i = 0; i < n; i++)
        {
            plates[i + 1] = plates[i] + (s[i] == '*' ? 1 : 0);
            if (s[i] == '|') last = i;
            left[i] = last;
        }
        last = n;
        for (int i = n - 1; i >= 0; i--)
        {
            if (s[i] == '|') last = i;
            right[i] = last;
        }
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int a = right[queries[q][0]];
            int b = left[queries[q][1]];
            answer[q] = a < b ? plates[b] - plates[a] : 0;
        }
        return answer;
    }
}
