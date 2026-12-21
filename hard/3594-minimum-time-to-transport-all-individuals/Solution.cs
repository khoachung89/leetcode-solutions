public class Solution
{
    public double MinTime(int n, int k, int m, int[] time, double[] mul)
    {
        int full = (1 << n) - 1;
        // slowest person and size of every group
        var slowest = new int[full + 1];
        var pop = new int[full + 1];
        for (int mask = 1; mask <= full; mask++)
        {
            int low = System.Numerics.BitOperations.TrailingZeroCount(mask);
            slowest[mask] = Math.Max(slowest[mask & (mask - 1)], time[low]);
            pop[mask] = pop[mask & (mask - 1)] + 1;
        }
        // state id: (mask * m + stage) * 2 + side, side 0 = boat at the camp, 1 = far side
        int Id(int mask, int stage, int side) => (mask * m + stage) * 2 + side;
        var dist = new double[(full + 1) * m * 2];
        Array.Fill(dist, double.PositiveInfinity);
        var pq = new PriorityQueue<(int mask, int stage, int side), double>();

        void Relax(double d, int mask, int stage, int side)
        {
            int key = Id(mask, stage, side);
            if (d < dist[key])
            {
                dist[key] = d;
                pq.Enqueue((mask, stage, side), d);
            }
        }

        Relax(0, full, 0, 0);
        while (pq.TryDequeue(out var st, out double d))
        {
            var (mask, stage, side) = st;
            if (d > dist[Id(mask, stage, side)]) continue;
            if (mask == 0) return d;
            if (side == 0)
            {
                // send any group of at most k people across
                for (int sub = mask; sub > 0; sub = (sub - 1) & mask)
                {
                    if (pop[sub] > k) continue;
                    double t = slowest[sub] * mul[stage];
                    Relax(d + t, mask ^ sub, (int)((stage + (long)Math.Floor(t)) % m), 1);
                }
            }
            else
            {
                // one person on the far side brings the boat back
                int there = full ^ mask;
                for (int r = 0; r < n; r++)
                {
                    if (((there >> r) & 1) == 0) continue;
                    double t = time[r] * mul[stage];
                    Relax(d + t, mask | (1 << r), (int)((stage + (long)Math.Floor(t)) % m), 0);
                }
            }
        }
        return -1;
    }
}
