public class Solution
{
    static int Lis(List<int[]> points)
    {
        // x ascending, y descending on equal x, so equal x never chain
        points.Sort((a, b) => a[0] != b[0] ? a[0].CompareTo(b[0]) : b[1].CompareTo(a[1]));
        var tails = new List<int>(); // tails[len-1] = smallest last y of a chain of that length
        foreach (var p in points)
        {
            int y = p[1], lo = 0, hi = tails.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (tails[mid] < y) lo = mid + 1; else hi = mid;
            }
            if (lo == tails.Count) tails.Add(y); else tails[lo] = y;
        }
        return tails.Count;
    }

    public int MaxPathLength(int[][] coordinates, int k)
    {
        int xk = coordinates[k][0], yk = coordinates[k][1];
        var below = coordinates.Where(p => p[0] < xk && p[1] < yk).ToList();
        var above = coordinates.Where(p => p[0] > xk && p[1] > yk).ToList();
        return Lis(below) + 1 + Lis(above);
    }
}
