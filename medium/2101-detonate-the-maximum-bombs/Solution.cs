public class Solution
{
    public int MaximumDetonation(int[][] bombs)
    {
        int n = bombs.Length;
        // edge i -> j when bomb j lies inside bomb i's blast circle (directed: radii differ)
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++)
        {
            adj[i] = new List<int>();
            long r = bombs[i][2];
            for (int j = 0; j < n; j++)
            {
                if (i == j) continue;
                long dx = bombs[i][0] - bombs[j][0];
                long dy = bombs[i][1] - bombs[j][1];
                if (dx * dx + dy * dy <= r * r) adj[i].Add(j); // long: squares exceed int range
            }
        }
        int best = 0;
        for (int s = 0; s < n; s++)
        {
            var seen = new bool[n];
            seen[s] = true;
            var stack = new Stack<int>();
            stack.Push(s);
            int count = 1;
            while (stack.Count > 0)
            {
                int u = stack.Pop();
                foreach (int v in adj[u])
                {
                    if (!seen[v])
                    {
                        seen[v] = true;
                        count++;
                        stack.Push(v);
                    }
                }
            }
            best = Math.Max(best, count);
        }
        return best;
    }
}
