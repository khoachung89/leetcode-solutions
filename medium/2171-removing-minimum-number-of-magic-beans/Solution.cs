public class Solution
{
    public long MinimumRemoval(int[] beans)
    {
        int[] sorted = (int[])beans.Clone();
        Array.Sort(sorted);
        int n = sorted.Length;
        long total = 0, keep = 0;
        for (int i = 0; i < n; i++)
        {
            total += sorted[i];
            // If every bag keeps sorted[i] (bags before i are emptied), we keep sorted[i] * (n - i).
            keep = Math.Max(keep, (long)sorted[i] * (n - i));
        }
        return total - keep;
    }
}
