public class Solution
{
    public int[] QueryResults(int limit, int[][] queries)
    {
        var ballColor = new Dictionary<int, int>();
        var colorCount = new Dictionary<int, int>();
        var result = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int ball = queries[i][0], color = queries[i][1];
            if (ballColor.TryGetValue(ball, out int old))
            {
                if (--colorCount[old] == 0) colorCount.Remove(old);
            }
            ballColor[ball] = color;
            colorCount[color] = colorCount.GetValueOrDefault(color) + 1;
            result[i] = colorCount.Count;
        }
        return result;
    }
}
