public class Solution
{
    public long MatrixSumQueries(int n, int[][] queries)
    {
        var rowsDone = new HashSet<int>();
        var colsDone = new HashSet<int>();
        long total = 0;
        // walking backwards, the first write to a line is the one that survives
        for (int k = queries.Length - 1; k >= 0; k--)
        {
            int kind = queries[k][0], index = queries[k][1], val = queries[k][2];
            if (kind == 0)
            {
                if (rowsDone.Add(index)) total += (long)val * (n - colsDone.Count); // cells not overwritten by later columns
            }
            else if (colsDone.Add(index))
            {
                total += (long)val * (n - rowsDone.Count);
            }
        }
        return total;
    }
}
