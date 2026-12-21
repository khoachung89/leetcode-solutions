public class Solution
{
    private List<int[]> children = new List<int[]>();
    private List<int> mark = new List<int>();
    private long total;

    public int MinInversions(string[] words, int[] target)
    {
        int n = words.Length;
        var pos = new int[n];
        for (int p = 0; p < n; p++) pos[target[p]] = p;

        // trie: children[node][letter 0..9] = child node or -1
        children.Add(NewNode());
        mark.Add(-1);
        for (int i = 0; i < n; i++)
        {
            int node = 0;
            foreach (char ch in words[i])
            {
                int c = ch - 'a';
                if (children[node][c] == -1)
                {
                    children[node][c] = children.Count;
                    children.Add(NewNode());
                    mark.Add(-1);
                }
                node = children[node][c];
            }
            mark[node] = pos[i];
        }

        total = 0;
        Dfs(0);
        return (int)total;
    }

    private static int[] NewNode()
    {
        var a = new int[10];
        Array.Fill(a, -1);
        return a;
    }

    // returns the sorted target positions of the subtree
    private List<int> Dfs(int node)
    {
        var lists = new List<List<int>>();
        foreach (int ch in children[node]) if (ch != -1) lists.Add(Dfs(ch));
        int c = lists.Count;
        if (c >= 2)
        {
            // w[i, j] = inversions when block i is placed before block j
            var w = new long[c, c];
            for (int i = 0; i < c; i++)
            {
                var a = lists[i];
                for (int j = i + 1; j < c; j++)
                {
                    var b = lists[j];
                    long cnt = 0;
                    int q = 0;
                    foreach (int x in a)
                    {
                        while (q < b.Count && b[q] < x) q++;
                        cnt += q;
                    }
                    w[i, j] = cnt;
                    w[j, i] = (long)a.Count * b.Count - cnt;
                }
            }
            int full = 1 << c;
            var add = new long[c][];
            for (int j = 0; j < c; j++)
            {
                var arr = new long[full];
                for (int mask = 1; mask < full; mask++)
                {
                    int low = mask & -mask;
                    arr[mask] = arr[mask ^ low] + w[System.Numerics.BitOperations.TrailingZeroCount(low), j];
                }
                add[j] = arr;
            }
            var dp = new long[full];
            Array.Fill(dp, long.MaxValue);
            dp[0] = 0;
            for (int mask = 0; mask < full; mask++)
            {
                long cur = dp[mask];
                if (cur == long.MaxValue) continue;
                for (int j = 0; j < c; j++)
                {
                    if ((mask & (1 << j)) != 0) continue;
                    int nm = mask | (1 << j);
                    long v = cur + add[j][mask];
                    if (v < dp[nm]) dp[nm] = v;
                }
            }
            total += dp[full - 1];
        }
        List<int> merged;
        if (c == 0) merged = new List<int>();
        else if (c == 1) merged = lists[0];
        else
        {
            merged = new List<int>();
            foreach (var l in lists) merged.AddRange(l);
            merged.Sort();
        }
        int p = mark[node];
        if (p >= 0)
        {
            // the node's own word precedes its whole subtree
            int k = merged.BinarySearch(p);
            if (k < 0) k = ~k;
            total += k;
            merged.Insert(k, p);
        }
        return merged;
    }
}
