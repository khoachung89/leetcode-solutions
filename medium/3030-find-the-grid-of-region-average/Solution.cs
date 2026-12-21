public class Solution
{
    public int[][] ResultGrid(int[][] image, int threshold)
    {
        int m = image.Length, n = image[0].Length;
        var total = new int[m, n]; // sum of the averages of regions covering a cell
        var count = new int[m, n]; // number of regions covering a cell
        for (int r = 0; r + 2 < m; r++)
        {
            for (int c = 0; c + 2 < n; c++)
            {
                bool ok = true;
                int sum = 0;
                for (int i = r; i < r + 3; i++)
                {
                    for (int j = c; j < c + 3; j++)
                    {
                        sum += image[i][j];
                        if (i + 1 < r + 3 && Math.Abs(image[i][j] - image[i + 1][j]) > threshold) ok = false;
                        if (j + 1 < c + 3 && Math.Abs(image[i][j] - image[i][j + 1]) > threshold) ok = false;
                    }
                }
                if (!ok) continue;
                int avg = sum / 9;
                for (int i = r; i < r + 3; i++)
                    for (int j = c; j < c + 3; j++)
                    {
                        total[i, j] += avg;
                        count[i, j]++;
                    }
            }
        }
        var result = new int[m][];
        for (int i = 0; i < m; i++)
        {
            result[i] = new int[n];
            for (int j = 0; j < n; j++)
                result[i][j] = count[i, j] > 0 ? total[i, j] / count[i, j] : image[i][j];
        }
        return result;
    }
}
