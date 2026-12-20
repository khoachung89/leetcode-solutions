public class Solution
{
    public int[][] FindFarmland(int[][] land)
    {
        int m = land.Length, n = land[0].Length;
        var groups = new List<int[]>();
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                // a group starts at a farmland cell with no farmland above or to its left
                if (land[i][j] == 1 && (i == 0 || land[i - 1][j] == 0) && (j == 0 || land[i][j - 1] == 0))
                {
                    int r = i;
                    while (r + 1 < m && land[r + 1][j] == 1) r++;
                    int c = j;
                    while (c + 1 < n && land[i][c + 1] == 1) c++;
                    groups.Add(new[] { i, j, r, c });
                }
            }
        }
        return groups.ToArray();
    }
}
