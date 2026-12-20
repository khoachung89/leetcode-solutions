public class Solution
{
    public int[][] SubstringXorQueries(string s, int[][] queries)
    {
        // best: value -> (left, right) of the shortest (then leftmost) substring with that value.
        var best = new Dictionary<int, (int L, int R)>();
        int n = s.Length;
        for (int i = 0; i < n; i++)
        {
            if (s[i] == '0')
            {
                best.TryAdd(0, (i, i)); // longer substrings starting with 0 are never shortest
                continue;
            }
            int val = 0;
            for (int j = i; j < Math.Min(n, i + 30); j++) // values stay below 2^30
            {
                val = (val << 1) | (s[j] - '0');
                if (!best.TryGetValue(val, out var cur) || cur.R - cur.L > j - i) best[val] = (i, j);
            }
        }
        var ans = new int[queries.Length][];
        for (int q = 0; q < queries.Length; q++)
        {
            int target = queries[q][0] ^ queries[q][1];
            ans[q] = best.TryGetValue(target, out var hit) ? new[] { hit.L, hit.R } : new[] { -1, -1 };
        }
        return ans;
    }
}
