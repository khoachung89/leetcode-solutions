public class Solution
{
    public int FindColoredRoot(int[][] edges, string colors)
    {
        int n = colors.Length;
        int Order(char ch) => ch == 'R' ? 0 : ch == 'B' ? 1 : 2; // the cycle R -> B -> W -> R
        var indeg = new int[n];
        var deg = new int[n];
        foreach (var e in edges)
        {
            int u = e[0], v = e[1];
            int cu = Order(colors[u]), cv = Order(colors[v]);
            deg[u]++;
            deg[v]++;
            if (cu == cv) return -1; // parent and child must differ
            // the edge points from parent to child: the child has the next colour
            if ((cu + 1) % 3 == cv) indeg[v]++;
            else indeg[u]++;
        }
        int root = -1;
        for (int i = 0; i < n; i++)
        {
            if (indeg[i] > 1) return -1;
            if (indeg[i] == 0)
            {
                if (root != -1) return -1;
                root = i;
            }
        }
        if (root == -1) return -1;
        // the root's children are all its neighbours
        return deg[root] <= 2 ? root : -1;
    }
}
