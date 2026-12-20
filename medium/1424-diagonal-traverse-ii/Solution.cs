public class Solution
{
    public int[] FindDiagonalOrder(IList<IList<int>> nums)
    {
        var buckets = new List<List<int>>(); // buckets[d] = values with row + col == d
        int count = 0;
        // Rows from the bottom up, so each diagonal is filled bottom-left first.
        for (int i = nums.Count - 1; i >= 0; i--)
        {
            for (int j = 0; j < nums[i].Count; j++)
            {
                int d = i + j;
                while (buckets.Count <= d) buckets.Add(new List<int>());
                buckets[d].Add(nums[i][j]);
                count++;
            }
        }
        var result = new int[count];
        int k = 0;
        foreach (var bucket in buckets)
            foreach (int v in bucket) result[k++] = v;
        return result;
    }
}
