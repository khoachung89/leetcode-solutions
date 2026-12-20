public class Solution
{
    public int[] SortItems(int n, int m, int[] group, IList<IList<int>> beforeItems)
    {
        // Give every ungrouped item a group of its own, so each item belongs to exactly one group.
        group = (int[])group.Clone();
        for (int i = 0; i < n; i++)
            if (group[i] == -1) group[i] = m++;

        var itemAdj = new List<int>[n];
        var itemIn = new int[n];
        var groupAdj = new List<int>[m];
        var groupIn = new int[m];
        for (int i = 0; i < n; i++) itemAdj[i] = new List<int>();
        for (int g = 0; g < m; g++) groupAdj[g] = new List<int>();
        for (int i = 0; i < n; i++)
        {
            foreach (int j in beforeItems[i]) // j must come before i
            {
                itemAdj[j].Add(i);
                itemIn[i]++;
                if (group[j] != group[i]) // the same rule between their groups
                {
                    groupAdj[group[j]].Add(group[i]);
                    groupIn[group[i]]++;
                }
            }
        }

        var itemOrder = Topo(itemAdj, itemIn);
        var groupOrder = Topo(groupAdj, groupIn);
        if (itemOrder == null || groupOrder == null) return new int[0];

        // Items keep their topological order inside each group's bucket.
        var buckets = new List<int>[m];
        for (int g = 0; g < m; g++) buckets[g] = new List<int>();
        foreach (int i in itemOrder) buckets[group[i]].Add(i);
        var result = new List<int>(n);
        foreach (int g in groupOrder) result.AddRange(buckets[g]);
        return result.ToArray();
    }

    // Kahn's algorithm; null when the graph has a cycle.
    private static List<int> Topo(List<int>[] adj, int[] indegIn)
    {
        var indeg = (int[])indegIn.Clone();
        var order = new List<int>();
        for (int v = 0; v < adj.Length; v++)
            if (indeg[v] == 0) order.Add(v);
        for (int k = 0; k < order.Count; k++)
            foreach (int w in adj[order[k]])
                if (--indeg[w] == 0) order.Add(w);
        return order.Count == adj.Length ? order : null;
    }
}
