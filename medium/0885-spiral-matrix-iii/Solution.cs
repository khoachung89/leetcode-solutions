public class Solution
{
    public int[][] SpiralMatrixIII(int rows, int cols, int rStart, int cStart)
    {
        int[] dr = { 0, 1, 0, -1 }; // east, south, west, north
        int[] dc = { 1, 0, -1, 0 };
        int total = rows * cols;
        var outList = new List<int[]> { new[] { rStart, cStart } };
        int r = rStart, c = cStart, step = 1, d = 0;
        while (outList.Count < total)
        {
            // Each run length is used twice, then it grows by one.
            for (int t = 0; t < 2; t++)
            {
                for (int s = 0; s < step; s++)
                {
                    r += dr[d];
                    c += dc[d];
                    if (r >= 0 && r < rows && c >= 0 && c < cols) outList.Add(new[] { r, c });
                }
                d = (d + 1) % 4;
            }
            step++;
        }
        return outList.ToArray();
    }
}
