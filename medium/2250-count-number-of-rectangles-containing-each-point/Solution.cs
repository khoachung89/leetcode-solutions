public class Solution
{
    public int[] CountRectangles(int[][] rectangles, int[][] points)
    {
        const int MaxH = 100; // heights are at most 100
        var byHeight = new List<int>[MaxH + 1];
        for (int h = 0; h <= MaxH; h++) byHeight[h] = new List<int>();
        foreach (var r in rectangles) byHeight[r[1]].Add(r[0]);
        foreach (var lengths in byHeight) lengths.Sort();

        var result = new int[points.Length];
        for (int i = 0; i < points.Length; i++)
        {
            int x = points[i][0], y = points[i][1], total = 0;
            for (int h = y; h <= MaxH; h++)
            {
                var lengths = byHeight[h];
                int lo = 0, hi = lengths.Count;
                while (lo < hi)
                {
                    int mid = (lo + hi) / 2;
                    if (lengths[mid] < x) lo = mid + 1; else hi = mid;
                }
                total += lengths.Count - lo;
            }
            result[i] = total;
        }
        return result;
    }
}
