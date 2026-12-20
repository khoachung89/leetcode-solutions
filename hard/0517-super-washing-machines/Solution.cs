public class Solution
{
    public int FindMinMoves(int[] machines)
    {
        int n = machines.Length;
        long total = 0;
        foreach (int m in machines) total += m;
        if (total % n != 0) return -1;
        int avg = (int)(total / n);
        long ans = 0, flow = 0; // flow: dresses that must cross the boundary right of machine i
        foreach (int m in machines)
        {
            int diff = m - avg;
            flow += diff;
            // A boundary passes one dress per move; a machine gives at most one per move.
            ans = Math.Max(ans, Math.Max(Math.Abs(flow), diff));
        }
        return (int)ans;
    }
}
