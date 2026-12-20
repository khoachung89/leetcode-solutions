public class Solution
{
    public IList<int> FindSmallestSetOfVertices(int n, IList<IList<int>> edges)
    {
        var hasIncoming = new bool[n];
        foreach (var e in edges) hasIncoming[e[1]] = true;
        // A node nobody points to can only be reached by starting there.
        var result = new List<int>();
        for (int v = 0; v < n; v++) if (!hasIncoming[v]) result.Add(v);
        return result;
    }
}
