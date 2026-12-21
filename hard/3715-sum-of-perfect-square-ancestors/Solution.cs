public class Solution
{
    public long SumOfAncestors(int n, int[][] edges, int[] nums)
    {
        // smallest prime factor sieve, then the square-free kernel of each value:
        // a * b is a perfect square exactly when a and b have the same kernel
        int m = nums.Max();
        var spf = Enumerable.Range(0, m + 1).ToArray();
        for (int i = 2; (long)i * i <= m; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= m; j += i) if (spf[j] == j) spf[j] = i;
        }
        int Kernel(int x)
        {
            int k = 1;
            while (x > 1)
            {
                int p = spf[x], e = 0;
                while (x % p == 0) { x /= p; e ^= 1; }
                if (e == 1) k *= p;
            }
            return k;
        }
        var key = nums.Select(Kernel).ToArray();
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges) { adj[e[0]].Add(e[1]); adj[e[1]].Add(e[0]); }

        var count = new int[m + 1]; // kernel -> nodes with it on the current root path
        long total = 0;
        // iterative DFS: (node, parent, entering?)
        var stack = new Stack<(int U, int Parent, bool Entering)>();
        stack.Push((0, -1, true));
        while (stack.Count > 0)
        {
            var (u, parent, entering) = stack.Pop();
            int k = key[u];
            if (!entering) { count[k]--; continue; }
            total += count[k]; // ancestors with the same kernel
            count[k]++;
            stack.Push((u, parent, false));
            foreach (int v in adj[u]) if (v != parent) stack.Push((v, u, true));
        }
        return total;
    }
}
