using System.Numerics;

public class Solution
{
    public int MaximumRows(int[][] matrix, int numSelect)
    {
        int n = matrix[0].Length;
        // each row as a bitmask of the columns holding a 1
        var rows = new int[matrix.Length];
        for (int i = 0; i < matrix.Length; i++)
            for (int j = 0; j < n; j++)
                if (matrix[i][j] == 1) rows[i] |= 1 << j;
        int best = 0;
        for (int mask = 0; mask < 1 << n; mask++)
        {
            if (BitOperations.PopCount((uint)mask) != numSelect) continue;
            // a row is covered when all its 1-columns are inside the chosen mask
            int covered = 0;
            foreach (int r in rows) if ((r & ~mask) == 0) covered++;
            best = Math.Max(best, covered);
        }
        return best;
    }
}
