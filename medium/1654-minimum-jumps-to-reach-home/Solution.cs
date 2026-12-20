public class Solution
{
    public int MinimumJumps(int[] forbidden, int a, int b, int x)
    {
        var bad = new HashSet<int>(forbidden);
        // no shortest path needs to go past this point
        int limit = Math.Max(x, forbidden.Length > 0 ? forbidden.Max() : 0) + a + b;
        // seen[back, p]: reached p, with back = 1 if the last jump went backward
        var seen = new bool[2, limit + 1];
        seen[0, 0] = true;
        var q = new Queue<(int p, int back)>();
        q.Enqueue((0, 0));
        int steps = 0;
        while (q.Count > 0)
        {
            for (int size = q.Count; size > 0; size--)
            {
                var (p, back) = q.Dequeue();
                if (p == x) return steps;
                int nf = p + a;
                if (nf <= limit && !bad.Contains(nf) && !seen[0, nf])
                {
                    seen[0, nf] = true;
                    q.Enqueue((nf, 0));
                }
                int nb = p - b;
                if (back == 0 && nb >= 0 && !bad.Contains(nb) && !seen[1, nb])
                {
                    seen[1, nb] = true;
                    q.Enqueue((nb, 1));
                }
            }
            steps++;
        }
        return -1;
    }
}
