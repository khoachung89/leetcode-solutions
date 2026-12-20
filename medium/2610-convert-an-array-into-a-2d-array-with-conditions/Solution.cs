public class Solution
{
    public IList<IList<int>> FindMatrix(int[] nums)
    {
        var count = new Dictionary<int, int>(); // value -> how many copies were placed so far
        var rows = new List<IList<int>>();
        foreach (int x in nums)
        {
            count.TryGetValue(x, out int k); // the k-th copy of x goes to row k
            if (k == rows.Count) rows.Add(new List<int>());
            rows[k].Add(x);
            count[x] = k + 1;
        }
        return rows;
    }
}
