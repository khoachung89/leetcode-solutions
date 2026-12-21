public class Solution
{
    public int[] CountOfPairs(int n, int x, int y)
    {
        var res = new int[n];
        for (int i = 1; i <= n; i++)
        {
            for (int j = i + 1; j <= n; j++)
            {
                // walk the line, or go through the extra street in either direction
                int d = Math.Min(j - i, Math.Min(Math.Abs(i - x) + 1 + Math.Abs(j - y), Math.Abs(i - y) + 1 + Math.Abs(j - x)));
                res[d - 1] += 2; // ordered pairs: (i, j) and (j, i)
            }
        }
        return res;
    }
}
