public class Solution
{
    public int[] CountSubTrees(int n, int[][] edges, string labels)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var cnt = new int[26];      // nodes of each label finished so far
        var before = new int[n];    // cnt[label] when we entered the node
        var ans = new int[n];
        var visited = new bool[n];
        var stack = new Stack<int>(); // v >= 0: enter v; ~v: leave v
        stack.Push(0);
        while (stack.Count > 0)
        {
            int v = stack.Pop();
            if (v >= 0)
            {
                visited[v] = true;
                before[v] = cnt[labels[v] - 'a'];
                stack.Push(~v);
                foreach (int u in adj[v]) if (!visited[u]) stack.Push(u);
            }
            else
            {
                v = ~v;
                int l = labels[v] - 'a';
                cnt[l]++;
                ans[v] = cnt[l] - before[v];
            }
        }
        return ans;
    }
}
