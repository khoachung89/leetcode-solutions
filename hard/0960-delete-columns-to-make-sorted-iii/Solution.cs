public class Solution
{
    public int MinDeletionSize(string[] strs)
    {
        // Keep the longest chain of columns i < j where every row has
        // strs[r][i] <= strs[r][j]; delete the rest.
        int m = strs[0].Length;
        var best = new int[m]; // longest chain of kept columns ending at j
        int longest = 0;
        for (int j = 0; j < m; j++)
        {
            best[j] = 1;
            for (int i = 0; i < j; i++)
            {
                if (best[i] + 1 > best[j] && strs.All(row => row[i] <= row[j]))
                    best[j] = best[i] + 1;
            }
            longest = Math.Max(longest, best[j]);
        }
        return m - longest;
    }
}
