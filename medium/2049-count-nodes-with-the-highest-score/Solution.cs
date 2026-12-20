public class Solution
{
    public int CountHighestScoreNodes(int[] parents)
    {
        int n = parents.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int node = 1; node < n; node++) children[parents[node]].Add(node);

        // BFS order from the root; reversed, every child comes before its parent
        var order = new List<int>(n) { 0 };
        for (int i = 0; i < order.Count; i++) order.AddRange(children[order[i]]);
        var size = new int[n];
        Array.Fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parents[order[i]]] += size[order[i]];

        long best = -1;
        int count = 0;
        for (int node = 0; node < n; node++)
        {
            // removing the node leaves each child subtree and the rest of the tree
            long score = 1;
            foreach (int child in children[node]) score *= size[child];
            if (n - size[node] > 0) score *= n - size[node];
            if (score > best)
            {
                best = score;
                count = 1;
            }
            else if (score == best)
            {
                count++;
            }
        }
        return count;
    }
}
