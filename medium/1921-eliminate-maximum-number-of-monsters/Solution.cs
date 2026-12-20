public class Solution
{
    public int EliminateMaximum(int[] dist, int[] speed)
    {
        int n = dist.Length;
        var arrive = new int[n + 1]; // monsters reaching the city at minute t
        for (int i = 0; i < n; i++)
        {
            int t = (dist[i] + speed[i] - 1) / speed[i];
            if (t < n) arrive[t]++;
        }
        int arrived = 0;
        for (int t = 0; t < n; t++)
        {
            arrived += arrive[t];
            if (arrived > t) return t;
        }
        return n;
    }
}
