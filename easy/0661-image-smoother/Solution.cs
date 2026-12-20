public class Solution
{
    public int[][] ImageSmoother(int[][] img)
    {
        int m = img.Length, n = img[0].Length;
        var result = new int[m][];
        for (int i = 0; i < m; i++)
        {
            result[i] = new int[n];
            for (int j = 0; j < n; j++)
            {
                int total = 0, count = 0;
                // Average over the up-to-3x3 block of cells that exist around (i, j).
                for (int r = Math.Max(0, i - 1); r < Math.Min(m, i + 2); r++)
                {
                    for (int c = Math.Max(0, j - 1); c < Math.Min(n, j + 2); c++)
                    {
                        total += img[r][c];
                        count++;
                    }
                }
                result[i][j] = total / count; // non-negative, so integer division rounds down
            }
        }
        return result;
    }
}
