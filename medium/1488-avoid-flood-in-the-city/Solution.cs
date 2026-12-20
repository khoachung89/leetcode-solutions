public class Solution
{
    public int[] AvoidFlood(int[] rains)
    {
        int n = rains.Length;
        // nxt[i]: union-find pointer to the first still unused dry day at index >= i
        // (n is a sentinel meaning "none"). Rain days are skipped from the start.
        int[] nxt = new int[n + 1];
        for (int i = 0; i < n; i++) nxt[i] = rains[i] == 0 ? i : i + 1;
        nxt[n] = n;

        int Find(int i)
        {
            int root = i;
            while (nxt[root] != root) root = nxt[root];
            while (nxt[i] != root) // path compression
            {
                int up = nxt[i];
                nxt[i] = root;
                i = up;
            }
            return root;
        }

        int[] ans = new int[n];
        for (int i = 0; i < n; i++) ans[i] = rains[i] > 0 ? -1 : 1; // unused dry days dry lake 1 (harmless)
        var last = new Dictionary<int, int>(); // lake -> day it last filled
        for (int day = 0; day < n; day++)
        {
            int lake = rains[day];
            if (lake == 0) continue;
            if (last.TryGetValue(lake, out int prev))
            {
                // Dry this lake on the earliest free dry day after it filled, before today.
                int d = Find(prev + 1);
                if (d >= day) return new int[0];
                ans[d] = lake;
                nxt[d] = d + 1; // used: point past it
            }
            last[lake] = day;
        }
        return ans;
    }
}
