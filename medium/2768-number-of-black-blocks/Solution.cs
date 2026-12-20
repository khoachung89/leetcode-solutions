public class Solution
{
    public long[] CountBlackBlocks(int m, int n, int[][] coordinates)
    {
        var blocks = new Dictionary<long, int>(); // top-left cell of a 2x2 block -> black cells inside it
        foreach (var c in coordinates)
        {
            int x = c[0], y = c[1];
            for (int a = x - 1; a <= x; a++)
            {
                for (int b = y - 1; b <= y; b++)
                {
                    if (a >= 0 && a < m - 1 && b >= 0 && b < n - 1)
                    {
                        long key = (long)a * n + b;
                        blocks[key] = blocks.TryGetValue(key, out int k) ? k + 1 : 1;
                    }
                }
            }
        }
        var result = new long[5];
        foreach (int count in blocks.Values) result[count]++;
        result[0] = (long)(m - 1) * (n - 1) - blocks.Count;
        return result;
    }
}
