public class Solution
{
    public long CountPaths(int n, int[][] edges)
    {
        // Sieve of Eratosthenes over the labels 1..n.
        var isPrime = new bool[n + 1];
        for (int i = 2; i <= n; i++) isPrime[i] = true;
        for (long p = 2; p * p <= n; p++)
            if (isPrime[p])
                for (long q = p * p; q <= n; q += p) isPrime[q] = false;

        // Union-find over non-prime nodes joined by non-prime edges.
        var parent = new int[n + 1];
        var size = new int[n + 1];
        for (int i = 0; i <= n; i++) { parent[i] = i; size[i] = 1; }
        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            int u = e[0], v = e[1];
            adj[u].Add(v);
            adj[v].Add(u);
            if (!isPrime[u] && !isPrime[v])
            {
                int a = Find(u), b = Find(v);
                if (a != b)
                {
                    if (size[a] < size[b]) (a, b) = (b, a);
                    parent[b] = a;
                    size[a] += size[b];
                }
            }
        }

        long total = 0;
        for (int p = 2; p <= n; p++)
        {
            if (!isPrime[p]) continue;
            long seen = 0; // non-prime nodes in the branches of p handled so far
            foreach (int v in adj[p])
            {
                if (isPrime[v]) continue;
                long s = size[Find(v)];
                total += s * (seen + 1);
                seen += s;
            }
        }
        return total;
    }
}
