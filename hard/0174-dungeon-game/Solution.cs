public class Solution
{
    public int CalculateMinimumHP(int[][] dungeon)
    {
        // need[j] = least health needed when stepping onto cell (i, j) of the
        // current row, filled from the bottom-right corner backwards.
        int m = dungeon.Length, n = dungeon[0].Length;
        var need = new int[n + 1];
        Array.Fill(need, int.MaxValue);
        need[n - 1] = 1; // virtual cell right of / below the princess: arrive with 1 HP
        for (int i = m - 1; i >= 0; i--)
        {
            for (int j = n - 1; j >= 0; j--)
            {
                int bestNext = Math.Min(need[j], need[j + 1]); // below or right
                need[j] = Math.Max(1, bestNext - dungeon[i][j]);
            }
            need[n] = int.MaxValue; // keep the sentinel only for the last row
        }
        return need[0];
    }
}
