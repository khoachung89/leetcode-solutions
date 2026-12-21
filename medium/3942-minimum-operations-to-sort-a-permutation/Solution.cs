public class Solution
{
    public int MinOperations(int[] nums)
    {
        int n = nums.Length;
        if (n == 1) return 0;
        int Mod(int x) => ((x % n) + n) % n;
        // both operations keep the cyclic order (or its mirror), so only
        // rotations of 0..n-1, increasing or decreasing, can ever be sorted
        bool inc = true, dec = true;
        for (int i = 0; i < n; i++)
        {
            int nx = nums[(i + 1) % n];
            if (nx != Mod(nums[i] + 1)) inc = false;
            if (nx != Mod(nums[i] - 1)) dec = false;
        }
        if (!inc && !dec) return -1;
        // BFS over the 2n states (direction, first element); id = d * n + s
        var dist = new int[2 * n];
        Array.Fill(dist, -1);
        int start = (inc ? 0 : 1) * n + nums[0];
        dist[start] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(start);
        while (queue.Count > 0)
        {
            int id = queue.Dequeue(), d = id / n, s = id % n;
            if (s == 0 && (d == 0 || n == 2)) return dist[id]; // for n = 2 both directions read [0, 1]
            int[] nxt = d == 0
                ? new[] { Mod(s + 1), n + Mod(s - 1) } // rotate left, reverse
                : new[] { n + Mod(s - 1), Mod(s + 1) };
            foreach (int t in nxt)
            {
                if (dist[t] == -1)
                {
                    dist[t] = dist[id] + 1;
                    queue.Enqueue(t);
                }
            }
        }
        return -1;
    }
}
