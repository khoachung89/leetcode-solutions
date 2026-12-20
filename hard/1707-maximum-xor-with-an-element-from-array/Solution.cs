public class Solution
{
    public int[] MaximizeXor(int[] nums, int[][] queries)
    {
        const int BITS = 30; // values are below 2^30
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        var order = Enumerable.Range(0, queries.Length).OrderBy(i => queries[i][1]).ToArray();
        // Binary trie in flat arrays: child[node, bit], node 0 is the root, 0 also means "no child".
        var child = new int[sorted.Length * BITS + 1, 2];
        int size = 1;
        var ans = new int[queries.Length];
        int j = 0;
        foreach (int qi in order)
        {
            int x = queries[qi][0], limit = queries[qi][1];
            // Insert every number allowed by this query's limit.
            while (j < sorted.Length && sorted[j] <= limit)
            {
                int v = sorted[j];
                int node = 0;
                for (int b = BITS - 1; b >= 0; b--)
                {
                    int bit = (v >> b) & 1;
                    if (child[node, bit] == 0) child[node, bit] = size++;
                    node = child[node, bit];
                }
                j++;
            }
            if (j == 0)
            {
                ans[qi] = -1; // no element is small enough
                continue;
            }
            int cur = 0, best = 0;
            for (int b = BITS - 1; b >= 0; b--)
            {
                int want = ((x >> b) & 1) ^ 1; // the opposite bit makes this XOR bit 1
                if (child[cur, want] != 0)
                {
                    best |= 1 << b;
                    cur = child[cur, want];
                }
                else
                {
                    cur = child[cur, want ^ 1];
                }
            }
            ans[qi] = best;
        }
        return ans;
    }
}
