public class Solution
{
    public int MaxPointsInsideSquare(int[][] points, string s)
    {
        var first = new long[26]; // smallest distance per tag
        Array.Fill(first, long.MaxValue);
        long limit = long.MaxValue; // smallest "second smallest" over all tags
        for (int i = 0; i < points.Length; i++)
        {
            long d = Math.Max(Math.Abs((long)points[i][0]), Math.Abs((long)points[i][1]));
            int c = s[i] - 'a';
            if (d < first[c])
            {
                limit = Math.Min(limit, first[c]);
                first[c] = d;
            }
            else
            {
                limit = Math.Min(limit, d);
            }
        }
        int count = 0;
        foreach (long d in first) if (d < limit) count++;
        return count;
    }
}
