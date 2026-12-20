public class Solution
{
    public int[] KWeakestRows(int[][] mat, int k)
    {
        static int Soldiers(int[] row)
        {
            int lo = 0, hi = row.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (row[mid] == 1) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        }
        var counts = mat.Select(Soldiers).ToArray();
        return Enumerable.Range(0, mat.Length)
            .OrderBy(i => counts[i])
            .ThenBy(i => i)
            .Take(k)
            .ToArray();
    }
}
