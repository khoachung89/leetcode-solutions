public class Solution
{
    public int MinimumHammingDistance(int[] source, int[] target, int[][] allowedSwaps)
    {
        int n = source.Length;
        var parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]]; // path halving
                x = parent[x];
            }
            return x;
        }
        foreach (var s in allowedSwaps) parent[Find(s[0])] = Find(s[1]);

        // Inside one component any permutation is reachable, so only the multiset of values matters.
        var pool = new Dictionary<int, Dictionary<int, int>>(); // root -> value -> count
        for (int i = 0; i < n; i++)
        {
            int r = Find(i);
            if (!pool.TryGetValue(r, out var bag)) pool[r] = bag = new Dictionary<int, int>();
            bag[source[i]] = bag.GetValueOrDefault(source[i]) + 1;
        }

        int mismatches = 0;
        for (int i = 0; i < n; i++)
        {
            var bag = pool[Find(i)];
            int c = bag.GetValueOrDefault(target[i]);
            if (c > 0) bag[target[i]] = c - 1;
            else mismatches++;
        }
        return mismatches;
    }
}
