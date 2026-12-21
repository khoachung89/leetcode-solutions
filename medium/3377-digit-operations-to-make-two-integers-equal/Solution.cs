public class Solution
{
    public int MinOperations(int n, int m)
    {
        int limit = 1;
        for (int i = 0; i < n.ToString().Length; i++) limit *= 10;
        var isPrime = new bool[limit];
        Array.Fill(isPrime, true);
        isPrime[0] = false;
        if (limit > 1) isPrime[1] = false;
        for (int i = 2; i * i < limit; i++)
        {
            if (!isPrime[i]) continue;
            for (int j = i * i; j < limit; j += i) isPrime[j] = false;
        }
        if (isPrime[n] || isPrime[m]) return -1;
        var dist = new int[limit];
        Array.Fill(dist, int.MaxValue);
        dist[n] = n;
        var pq = new PriorityQueue<int, int>();
        pq.Enqueue(n, n);
        while (pq.TryDequeue(out int x, out int d))
        {
            if (d > dist[x]) continue;
            if (x == m) return d;
            for (int p = 1; p < limit; p *= 10)
            {
                int digit = x / p % 10;
                if (digit < 9) Relax(x + p);
                if (digit > 0) Relax(x - p);
            }

            void Relax(int y)
            {
                if (isPrime[y] || d + y >= dist[y]) return;
                dist[y] = d + y;
                pq.Enqueue(y, d + y);
            }
        }
        return -1;
    }
}
