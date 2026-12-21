using System.Numerics;

public class Solution
{
    public int MaxLen(int n, int[][] edges, string label)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        // nbr[v, c] = bitmask of neighbours of v whose label is letter c
        var nbr = new int[n, 26];
        var lab = new int[n];
        for (int i = 0; i < n; i++) lab[i] = label[i] - 'a';
        foreach (var e in edges)
        {
            int u = e[0], v = e[1];
            adj[u].Add(v);
            adj[v].Add(u);
            nbr[u, lab[v]] |= 1 << v;
            nbr[v, lab[u]] |= 1 << u;
        }

        // State: (visited mask, end u, end v) with u <= v. The path read from u to v
        // is a palindrome; extend both ends at once with two equal labels.
        var seen = new bool[(1 << n) * n * n];
        var stack = new Stack<(int mask, int u, int v)>();
        int best = 1;

        void Add(int mask, int u, int v)
        {
            if (u > v) (u, v) = (v, u);
            int key = (mask * n + u) * n + v;
            if (!seen[key])
            {
                seen[key] = true;
                stack.Push((mask, u, v));
            }
        }

        for (int u = 0; u < n; u++) Add(1 << u, u, u); // odd length: a single centre node
        foreach (var e in edges)
        {
            if (lab[e[0]] == lab[e[1]])
            {
                best = 2;
                Add((1 << e[0]) | (1 << e[1]), e[0], e[1]); // even length: a centre edge
            }
        }

        while (stack.Count > 0 && best < n)
        {
            var (mask, u, v) = stack.Pop();
            int length = BitOperations.PopCount((uint)mask);
            if (length > best) best = length;
            foreach (int a in adj[u])
            {
                if (((mask >> a) & 1) != 0) continue;
                int cand = nbr[v, lab[a]] & ~mask & ~(1 << a);
                while (cand != 0)
                {
                    int low = cand & -cand;
                    cand ^= low;
                    Add(mask | (1 << a) | low, a, BitOperations.TrailingZeroCount(low));
                }
            }
        }
        return best;
    }
}
