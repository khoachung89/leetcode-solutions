public class Solution
{
    public IList<int> GoodSubsetofBinaryMatrix(int[][] grid)
    {
        var first = new Dictionary<int, int>(); // row bitmask -> smallest row index with that mask
        for (int i = 0; i < grid.Length; i++)
        {
            int mask = 0;
            for (int j = 0; j < grid[i].Length; j++) mask |= grid[i][j] << j;
            if (mask == 0) return new List<int> { i }; // an all-zero row is good on its own
            if (!first.ContainsKey(mask)) first[mask] = i;
        }
        // With at most 5 columns there are at most 32 distinct masks: try every pair.
        foreach (var (a, i) in first)
            foreach (var (b, j) in first)
                if ((a & b) == 0) return new List<int> { Math.Min(i, j), Math.Max(i, j) };
        return new List<int>();
    }
}
