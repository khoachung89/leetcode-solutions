public class Solution
{
    public int MinimumCost(string target, string[] words, int[] costs)
    {
        const int INF = int.MaxValue;
        // Aho-Corasick automaton over the words; node count is at most total word length + 1.
        int total = 1;
        foreach (var w in words) total += w.Length;
        var go = new int[total * 26];
        Array.Fill(go, -1);
        var cost = new int[total]; // cheapest word ending at this node
        Array.Fill(cost, INF);
        var depth = new int[total];
        int m = 1;
        for (int k = 0; k < words.Length; k++)
        {
            int u = 0;
            foreach (char ch in words[k])
            {
                int x = ch - 'a';
                if (go[u * 26 + x] < 0)
                {
                    go[u * 26 + x] = m;
                    depth[m] = depth[u] + 1;
                    m++;
                }
                u = go[u * 26 + x];
            }
            if (costs[k] < cost[u]) cost[u] = costs[k];
        }
        var fail = new int[m];
        var output = new int[m]; // nearest proper suffix node that ends a word (0 = none)
        var q = new int[m];
        int head = 0, tail = 0;
        for (int x = 0; x < 26; x++)
        {
            int v = go[x];
            if (v < 0) go[x] = 0;
            else q[tail++] = v;
        }
        while (head < tail)
        {
            int u = q[head++];
            int f = fail[u];
            output[u] = cost[f] < INF ? f : output[f];
            for (int x = 0; x < 26; x++)
            {
                int v = go[u * 26 + x];
                if (v < 0) go[u * 26 + x] = go[f * 26 + x];
                else
                {
                    fail[v] = go[f * 26 + x];
                    q[tail++] = v;
                }
            }
        }

        // dp[i] = cheapest way to build target[0..i)
        int n = target.Length;
        var dp = new int[n + 1];
        Array.Fill(dp, INF);
        dp[0] = 0;
        int state = 0;
        for (int i = 1; i <= n; i++)
        {
            state = go[state * 26 + target[i - 1] - 'a'];
            int v = cost[state] < INF ? state : output[state];
            int best = INF;
            while (v != 0) // every word that ends at position i, one per distinct length
            {
                int prev = dp[i - depth[v]];
                if (prev < INF && prev + cost[v] < best) best = prev + cost[v];
                v = output[v];
            }
            dp[i] = best;
        }
        return dp[n] < INF ? dp[n] : -1;
    }
}
