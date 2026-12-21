public class Solution
{
    public int FindChampion(int[][] grid)
    {
        // Elimination: keep a candidate; whoever beats it takes its place.
        int cand = 0;
        for (int i = 1; i < grid.Length; i++)
        {
            if (grid[i][cand] == 1) cand = i;
        }
        return cand;
    }
}
