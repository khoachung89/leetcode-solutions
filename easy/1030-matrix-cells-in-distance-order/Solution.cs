public class Solution
{
    public int[][] AllCellsDistOrder(int rows, int cols, int rCenter, int cCenter)
    {
        // Bucket sort: distances are small integers, at most (rows - 1) + (cols - 1).
        var buckets = new List<int[]>[rows + cols - 1];
        for (int d = 0; d < buckets.Length; d++) buckets[d] = new List<int[]>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                buckets[Math.Abs(r - rCenter) + Math.Abs(c - cCenter)].Add(new[] { r, c });
        var result = new int[rows * cols][];
        int k = 0;
        foreach (var bucket in buckets)
            foreach (var cell in bucket) result[k++] = cell;
        return result;
    }
}
