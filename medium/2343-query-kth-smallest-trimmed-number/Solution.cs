public class Solution
{
    public int[] SmallestTrimmedNumbers(string[] nums, int[][] queries)
    {
        int n = nums.Length, len = nums[0].Length;
        var order = Enumerable.Range(0, n).ToList();
        // orders[t]: indices sorted by their last t digits, ties by index
        var orders = new List<List<int>> { order };
        for (int pos = len - 1; pos >= 0; pos--)
        {
            var buckets = new List<int>[10];
            for (int d = 0; d < 10; d++) buckets[d] = new List<int>();
            foreach (int i in order) buckets[nums[i][pos] - '0'].Add(i); // stable pass
            order = buckets.SelectMany(b => b).ToList();
            orders.Add(order);
        }
        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++) ans[q] = orders[queries[q][1]][queries[q][0] - 1];
        return ans;
    }
}
