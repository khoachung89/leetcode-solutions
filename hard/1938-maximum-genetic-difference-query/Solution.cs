public class Solution
{
    const int BITS = 18;
    int[] nxt0, nxt1, cnt;
    int size;

    public int[] MaxGeneticDifference(int[] parents, int[][] queries)
    {
        int n = parents.Length;
        var children = new List<int>[n];
        var byNode = new List<(int val, int qi)>[n];
        for (int i = 0; i < n; i++) { children[i] = new List<int>(); byNode[i] = new List<(int, int)>(); }
        int root = -1;
        for (int i = 0; i < n; i++)
        {
            if (parents[i] == -1) root = i;
            else children[parents[i]].Add(i);
        }
        for (int qi = 0; qi < queries.Length; qi++) byNode[queries[qi][0]].Add((queries[qi][1], qi));

        int cap = n * BITS + 1;
        nxt0 = new int[cap]; nxt1 = new int[cap]; cnt = new int[cap]; size = 1;

        var ans = new int[queries.Length];
        var stack = new Stack<(int node, bool leaving)>();
        stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, leaving) = stack.Pop();
            if (leaving) { Update(node, -1); continue; }
            Update(node, 1);
            foreach (var (val, qi) in byNode[node]) ans[qi] = Best(val);
            stack.Push((node, true));
            foreach (int c in children[node]) stack.Push((c, false));
        }
        return ans;
    }

    void Update(int x, int d)
    {
        int cur = 0;
        for (int b = BITS - 1; b >= 0; b--)
        {
            var arr = ((x >> b) & 1) == 1 ? nxt1 : nxt0;
            if (arr[cur] == 0) arr[cur] = size++;
            cur = arr[cur];
            cnt[cur] += d;
        }
    }

    int Best(int x)
    {
        int cur = 0, res = 0;
        for (int b = BITS - 1; b >= 0; b--)
        {
            int bit = (x >> b) & 1;
            int want = bit == 1 ? nxt0[cur] : nxt1[cur];
            if (want != 0 && cnt[want] > 0) { res |= 1 << b; cur = want; }
            else cur = bit == 1 ? nxt1[cur] : nxt0[cur];
        }
        return res;
    }
}
