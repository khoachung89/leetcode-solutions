public class Solution
{
    public int[][] KClosest(int[][] points, int k)
    {
        // Quickselect on squared distance: afterwards the k closest points sit in pts[0..k-1].
        var pts = (int[][])points.Clone();
        var rng = new Random();
        long Dist(int[] p) => (long)p[0] * p[0] + (long)p[1] * p[1];
        void Swap(int a, int b) { var t = pts[a]; pts[a] = pts[b]; pts[b] = t; }
        int lo = 0, hi = pts.Length - 1;
        while (lo < hi)
        {
            Swap(rng.Next(lo, hi + 1), hi);
            long pivot = Dist(pts[hi]);
            int store = lo;
            for (int i = lo; i < hi; i++)
            {
                if (Dist(pts[i]) < pivot) Swap(i, store++);
            }
            Swap(store, hi);
            if (store == k - 1) break;
            if (store < k - 1) lo = store + 1;
            else hi = store - 1;
        }
        return pts.Take(k).ToArray();
    }
}
