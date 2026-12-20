public class Solution
{
    public int MinDeletionSize(string[] strs)
    {
        int n = strs.Length;
        // settled[i] is true once the kept columns already make strs[i] < strs[i + 1].
        var settled = new bool[Math.Max(n - 1, 0)];
        int deleted = 0;
        for (int col = 0; col < strs[0].Length; col++)
        {
            // A column must go if it puts some unsettled pair out of order.
            bool bad = false;
            for (int i = 0; i + 1 < n; i++)
            {
                if (!settled[i] && strs[i][col] > strs[i + 1][col])
                {
                    bad = true;
                    break;
                }
            }
            if (bad)
            {
                deleted++;
                continue;
            }
            // Keep it: pairs that differ here are now decided for good.
            for (int i = 0; i + 1 < n; i++)
            {
                if (strs[i][col] < strs[i + 1][col]) settled[i] = true;
            }
        }
        return deleted;
    }
}
