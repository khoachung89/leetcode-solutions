public class Solution
{
    public int FindMaxValueOfEquation(int[][] points, int k)
    {
        // For i < j the value is (yj + xj) + (yi - xi); keep candidates i in a deque
        // with decreasing yi - xi and drop those whose x is more than k behind.
        var dq = new LinkedList<(int Diff, int X)>();
        int best = int.MinValue;
        foreach (var p in points)
        {
            int x = p[0], y = p[1];
            while (dq.Count > 0 && x - dq.First!.Value.X > k) dq.RemoveFirst();
            if (dq.Count > 0) best = Math.Max(best, dq.First!.Value.Diff + y + x);
            while (dq.Count > 0 && dq.Last!.Value.Diff <= y - x) dq.RemoveLast();
            dq.AddLast((y - x, x));
        }
        return best;
    }
}
