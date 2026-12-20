public class Solution
{
    public int KthSmallest(int[][] mat, int k)
    {
        // sums = the k smallest sums of one pick per row, over the rows merged so far.
        var sums = new List<int> { 0 };
        foreach (var row in mat)
        {
            var next = new List<int>(sums.Count * row.Length);
            foreach (int s in sums)
                foreach (int x in row) next.Add(s + x);
            next.Sort();
            if (next.Count > k) next.RemoveRange(k, next.Count - k);
            sums = next;
        }
        return sums[k - 1];
    }
}
